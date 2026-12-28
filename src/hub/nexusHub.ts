import * as THREE from 'three';
import {
  type AvatarAccessory,
  FUTURE_EXPERIENCES,
  type PlayerCosmetics,
  type PlayerProfile,
  type PortalState,
  TRIAL_MANIFESTS,
  type TrialId,
} from '../types';
import type { AudioService } from '../services/audio';
import {
  createBoardwalkTexture,
  createHexDeckTexture,
  createLabelSprite,
  createMetalPanelTexture,
  createSkyscraperTexture,
} from '../services/textures';

export type HubInteractTarget =
  | { kind: 'portal'; trialId: TrialId; title: string; subtitle: string; actionLabel: string; state: PortalState }
  | { kind: 'core'; title: string; subtitle: string; actionLabel: string; ready: boolean; restored: boolean }
  | { kind: 'board'; title: string; subtitle: string; actionLabel: string }
  | { kind: 'trophy'; title: string; subtitle: string; actionLabel: string }
  | { kind: 'avatar'; title: string; subtitle: string; actionLabel: string }
  | { kind: 'future'; title: string; subtitle: string; actionLabel: string; genre: string };

interface InteractZone {
  position: THREE.Vector3;
  radius: number;
  getTarget: () => HubInteractTarget;
}

function createOceanRippleTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#06b6d4';
  ctx.fillRect(0, 0, size, size);

  // Soft overlapping turquoise swells
  for (let i = 0; i < 90; i++) {
    const x = (i * 53) % size;
    const y = (i * 97) % size;
    const rx = 20 + (i % 5) * 10;
    const ry = 5 + (i % 3) * 3;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(103, 232, 249, 0.24)' : 'rgba(8, 145, 178, 0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Crisp sunlit wave glints
  ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
  for (let i = 0; i < 48; i++) {
    const x = (i * 71 + 13) % size;
    const y = (i * 41 + 29) % size;
    const w = 10 + (i % 4) * 6;
    ctx.beginPath();
    ctx.ellipse(x, y, w, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(18, 18);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ExplorerAvatar {
  public readonly root = new THREE.Group();
  private bodyPivot = new THREE.Group();
  private bodyMat: THREE.MeshStandardMaterial;
  private accentMat: THREE.MeshStandardMaterial;
  private sneakerAccentMat: THREE.MeshStandardMaterial;
  private leftArmPivot = new THREE.Group();
  private rightArmPivot = new THREE.Group();
  private leftLegPivot = new THREE.Group();
  private rightLegPivot = new THREE.Group();
  private accessoryGroup = new THREE.Group();
  private bobPhase = 0;
  private currentAccessory: AvatarAccessory = 'visor';
  private shadowMesh: THREE.Mesh;
  private wasGrounded = true;
  private scaleY = 1;
  private leanX = 0;

  constructor(colorHex = '#22d3ee', accessory: AvatarAccessory = 'visor') {
    this.root.add(this.bodyPivot);

    this.bodyMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      roughness: 0.36,
      metalness: 0.14,
      emissive: new THREE.Color(colorHex),
      emissiveIntensity: 0.08,
    });
    this.accentMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.28,
      metalness: 0.22,
    });
    this.sneakerAccentMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(colorHex),
      roughness: 0.32,
      metalness: 0.18,
    });

    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xf1c29b,
      roughness: 0.62,
      metalness: 0.02,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.55,
      metalness: 0.08,
    });
    const pantsMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      roughness: 0.58,
      metalness: 0.08,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.42,
      metalness: 0.25,
    });
    const strapMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.48,
      metalness: 0.2,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.25,
      metalness: 0.72,
    });

    // Tapered athletic torso / tech-jacket (~1.85m heroic humanoid silhouette)
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.2, 0.56, 12), this.bodyMat);
    torso.scale.set(1.06, 1, 0.76);
    torso.position.y = 1.07;
    torso.castShadow = true;
    this.bodyPivot.add(torso);

    // Crisp jacket collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.042, 8, 18), this.accentMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 1.35, 0);
    this.bodyPivot.add(collar);

    // Crossbody tactical strap + waist belt with buckle
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.62, 0.36), strapMat);
    strap.position.set(0.02, 1.08, 0.01);
    strap.rotation.z = -0.62;
    this.bodyPivot.add(strap);

    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.208, 0.208, 0.085, 12), darkTrimMat);
    belt.scale.set(1.06, 1, 0.78);
    belt.position.y = 0.78;
    this.bodyPivot.add(belt);

    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.075, 0.05), goldMat);
    buckle.position.set(0, 0.78, 0.165);
    this.bodyPivot.add(buckle);

    // Core chest emblem
    const emblem = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.072, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: new THREE.Color(colorHex),
        emissiveIntensity: 1.15,
        roughness: 0.15,
      })
    );
    emblem.position.set(-0.08, 1.14, 0.19);
    this.bodyPivot.add(emblem);

    // Compact sporty backpack thruster unit
    const pack = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.4, 0.14), darkTrimMat);
    pack.position.set(0, 1.1, -0.2);
    pack.castShadow = true;
    this.bodyPivot.add(pack);
    const packStripe = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.03), this.accentMat);
    packStripe.position.set(0, 1.2, -0.275);
    this.bodyPivot.add(packStripe);

    const nozzleGeo = new THREE.CylinderGeometry(0.045, 0.062, 0.1, 10);
    const nozzleMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.35,
    });
    [-0.085, 0.085].forEach((nx) => {
      const nozzle = new THREE.Mesh(nozzleGeo, nozzleMat);
      nozzle.position.set(nx, 0.87, -0.21);
      this.bodyPivot.add(nozzle);
    });

    // Neck + warm skin-tone sculpted rounded head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.12, 10), skinMat);
    neck.position.y = 1.4;
    this.bodyPivot.add(neck);

    const headGroup = new THREE.Group();
    headGroup.position.y = 1.61;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.198, 16, 14), skinMat);
    head.scale.set(0.96, 1.07, 1.0);
    head.castShadow = true;
    headGroup.add(head);

    // Expressive dark eyes with crisp white catchlights
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2 });
    const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    [-0.068, 0.068].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), eyeMat);
      eye.scale.set(1, 1.15, 0.55);
      eye.position.set(ex, 0.015, 0.184);
      headGroup.add(eye);

      const glint = new THREE.Mesh(new THREE.SphereGeometry(0.0085, 6, 6), glintMat);
      glint.position.set(ex + 0.009, 0.024, 0.197);
      headGroup.add(glint);

      const brow = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.016, 0.018), hairMat);
      brow.position.set(ex, 0.062, 0.182);
      brow.rotation.z = ex < 0 ? 0.12 : -0.12;
      headGroup.add(brow);
    });

    // Stylized swept hair cap + crest/tuft
    const hairCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.208, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
      hairMat
    );
    hairCap.scale.set(1.0, 1.06, 1.04);
    hairCap.position.set(0, 0.015, -0.015);
    hairCap.rotation.x = -0.22;
    headGroup.add(hairCap);

    const hairCrest = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.22, 8), hairMat);
    hairCrest.scale.set(1.35, 0.9, 1.15);
    hairCrest.position.set(0.02, 0.22, 0.06);
    hairCrest.rotation.x = 0.72;
    hairCrest.rotation.z = -0.18;
    headGroup.add(hairCrest);

    const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.145, 10, 8), hairMat);
    hairBack.scale.set(1.05, 0.78, 0.9);
    hairBack.position.set(0, 0.03, -0.135);
    headGroup.add(hairBack);

    this.bodyPivot.add(headGroup);

    // Tapered athletic arms pivoted at shoulders + gloved hands
    const upperArmGeo = new THREE.CylinderGeometry(0.072, 0.056, 0.44, 10);
    const shoulderGeo = new THREE.SphereGeometry(0.092, 10, 10);
    const gloveGeo = new THREE.SphereGeometry(0.062, 10, 10);

    const buildArm = (pivot: THREE.Group, side: number) => {
      pivot.position.set(side * 0.31, 1.31, 0);
      const shoulder = new THREE.Mesh(shoulderGeo, this.bodyMat);
      shoulder.castShadow = true;
      pivot.add(shoulder);

      const arm = new THREE.Mesh(upperArmGeo, this.accentMat);
      arm.position.set(side * 0.015, -0.23, 0);
      arm.rotation.z = side * 0.09;
      arm.castShadow = true;
      pivot.add(arm);

      const glove = new THREE.Mesh(gloveGeo, darkTrimMat);
      glove.position.set(side * 0.038, -0.46, 0.01);
      glove.castShadow = true;
      pivot.add(glove);

      this.bodyPivot.add(pivot);
    };
    buildArm(this.leftArmPivot, -1);
    buildArm(this.rightArmPivot, 1);

    // Tapered athletic hips + legs pivoted at hip + chunky athletic sneakers
    const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.175, 0.18, 12), pantsMat);
    hips.scale.set(1.06, 1, 0.8);
    hips.position.y = 0.68;
    this.bodyPivot.add(hips);

    const legGeo = new THREE.CylinderGeometry(0.088, 0.066, 0.5, 10);
    const soleGeo = new THREE.BoxGeometry(0.16, 0.065, 0.27);
    const upperShoeGeo = new THREE.BoxGeometry(0.145, 0.095, 0.22);
    const stripeGeo = new THREE.BoxGeometry(0.152, 0.028, 0.13);

    const buildLeg = (pivot: THREE.Group, side: number) => {
      pivot.position.set(side * 0.125, 0.64, 0);
      const leg = new THREE.Mesh(legGeo, pantsMat);
      leg.position.set(0, -0.26, 0);
      leg.castShadow = true;
      pivot.add(leg);

      // Chunky sneaker (crisp white sole + accent upper + stripe)
      const sole = new THREE.Mesh(soleGeo, this.accentMat);
      sole.position.set(0, -0.605, 0.045);
      sole.castShadow = true;
      pivot.add(sole);

      const upper = new THREE.Mesh(upperShoeGeo, this.sneakerAccentMat);
      upper.position.set(0, -0.535, 0.03);
      upper.castShadow = true;
      pivot.add(upper);

      const stripe = new THREE.Mesh(stripeGeo, this.accentMat);
      stripe.position.set(0, -0.535, 0.035);
      pivot.add(stripe);

      this.bodyPivot.add(pivot);
    };
    buildLeg(this.leftLegPivot, -1);
    buildLeg(this.rightLegPivot, 1);

    // Soft coastal ground contact shadow blob
    this.shadowMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 24),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.3, depthWrite: false })
    );
    this.shadowMesh.rotation.x = -Math.PI / 2;
    this.shadowMesh.position.y = 0.03;
    this.root.add(this.shadowMesh);

    this.bodyPivot.add(this.accessoryGroup);
    this.applyCosmetics({ color: colorHex, accessory, unlockedColors: [], unlockedAccessories: [] });
  }

  public applyCosmetics(cos: PlayerCosmetics): void {
    const c = new THREE.Color(cos.color);
    this.bodyMat.color.copy(c);
    this.bodyMat.emissive.copy(c);
    this.sneakerAccentMat.color.copy(c);
    if (cos.accessory !== this.currentAccessory || this.accessoryGroup.children.length === 0) {
      this.currentAccessory = cos.accessory;
      while (this.accessoryGroup.children.length > 0) {
        this.accessoryGroup.remove(this.accessoryGroup.children[0]);
      }
      const accMat = new THREE.MeshStandardMaterial({
        color: c,
        emissive: c,
        emissiveIntensity: 0.55,
        roughness: 0.22,
        metalness: 0.45,
      });
      if (cos.accessory === 'visor') {
        const lens = new THREE.Mesh(
          new THREE.BoxGeometry(0.32, 0.075, 0.08),
          new THREE.MeshStandardMaterial({
            color: c,
            emissive: c,
            emissiveIntensity: 0.72,
            roughness: 0.12,
            metalness: 0.65,
            transparent: true,
            opacity: 0.88,
          })
        );
        lens.position.set(0, 1.625, 0.175);
        const strap = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.018, 6, 20), accMat);
        strap.rotation.x = Math.PI / 2;
        strap.position.set(0, 1.625, -0.005);
        this.accessoryGroup.add(lens, strap);
      } else if (cos.accessory === 'wings') {
        const wingGeo = new THREE.BoxGeometry(0.56, 0.22, 0.045);
        const lw = new THREE.Mesh(wingGeo, accMat);
        lw.position.set(-0.44, 1.24, -0.25);
        lw.rotation.z = 0.38;
        lw.rotation.y = 0.26;
        const rw = new THREE.Mesh(wingGeo, accMat);
        rw.position.set(0.44, 1.24, -0.25);
        rw.rotation.z = -0.38;
        rw.rotation.y = -0.26;
        this.accessoryGroup.add(lw, rw);
      } else if (cos.accessory === 'cape') {
        const cape = new THREE.Mesh(
          new THREE.BoxGeometry(0.48, 0.88, 0.045),
          new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.2, roughness: 0.58 })
        );
        cape.position.set(0, 0.9, -0.29);
        cape.rotation.x = 0.18;
        this.accessoryGroup.add(cape);
      } else if (cos.accessory === 'halo') {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.028, 10, 32), accMat);
        halo.rotation.x = Math.PI / 2;
        halo.position.set(0, 1.98, 0);
        this.accessoryGroup.add(halo);
      }
    }
  }

  public setShadowOffset(groundHeightBelow: number): void {
    const clamped = Math.max(0, groundHeightBelow);
    this.shadowMesh.position.y = -clamped + 0.03;
    const s = Math.max(0.4, 1 - clamped * 0.08);
    this.shadowMesh.scale.set(s, s, 1);
  }

  public animate(dt: number, speedRatio: number, grounded: boolean): void {
    // Jump / land squash-and-stretch pulses
    if (this.wasGrounded && !grounded) {
      this.scaleY = 1.18;
    } else if (!this.wasGrounded && grounded) {
      this.scaleY = 0.78;
    }
    this.wasGrounded = grounded;

    const recover = Math.min(1, dt * 11);
    this.scaleY += (1 - this.scaleY) * recover;
    const scaleXZ = 1 / Math.sqrt(Math.max(0.5, this.scaleY));
    this.bodyPivot.scale.set(scaleXZ, this.scaleY, scaleXZ);

    // Subtle forward lean while running
    const targetLean = grounded && speedRatio > 0.05 ? 0.14 * speedRatio : 0;
    this.leanX += (targetLean - this.leanX) * Math.min(1, dt * 10);
    this.bodyPivot.rotation.x = this.leanX;

    if (!grounded) {
      this.leftLegPivot.rotation.x = -0.35;
      this.rightLegPivot.rotation.x = 0.35;
      this.leftArmPivot.rotation.x = -0.7;
      this.rightArmPivot.rotation.x = -0.7;
      return;
    }
    if (speedRatio > 0.05) {
      this.bobPhase += dt * (7.5 + speedRatio * 5);
      const swing = Math.sin(this.bobPhase) * 0.56 * speedRatio;
      this.leftLegPivot.rotation.x = swing;
      this.rightLegPivot.rotation.x = -swing;
      this.leftArmPivot.rotation.x = -swing * 0.85;
      this.rightArmPivot.rotation.x = swing * 0.85;
    } else {
      this.bobPhase += dt * 2.2;
      const idle = Math.sin(this.bobPhase) * 0.035;
      this.leftLegPivot.rotation.x *= 0.82;
      this.rightLegPivot.rotation.x *= 0.82;
      this.leftArmPivot.rotation.x = idle;
      this.rightArmPivot.rotation.x = -idle;
    }
  }
}

export class NexusHubWorld {
  public readonly scene = new THREE.Scene();
  public readonly camera: THREE.PerspectiveCamera;
  public readonly avatar: ExplorerAvatar;

  private audio: AudioService;
  private getProfile: () => PlayerProfile;
  private coreMesh: THREE.Mesh;
  private coreRings: THREE.Mesh[] = [];
  private coreLight: THREE.PointLight;
  private socketMeshes: Record<TrialId, THREE.Mesh> = {} as Record<TrialId, THREE.Mesh>;
  private socketBeams: Record<TrialId, THREE.Mesh> = {} as Record<TrialId, THREE.Mesh>;
  private portalRings: Record<TrialId, THREE.Mesh> = {} as Record<TrialId, THREE.Mesh>;
  private portalExtraRings: THREE.Mesh[] = [];
  private portalInners: Record<TrialId, THREE.Mesh> = {} as Record<TrialId, THREE.Mesh>;
  private portalBeacons: Record<TrialId, THREE.Mesh> = {} as Record<TrialId, THREE.Mesh>;
  private bridgeGlowMats: Record<TrialId, THREE.MeshStandardMaterial> = {} as Record<TrialId, THREE.MeshStandardMaterial>;
  private pylonCaps: THREE.MeshStandardMaterial[] = [];
  private guideStripMat: THREE.MeshStandardMaterial;
  private oceanTex: THREE.CanvasTexture;
  private cloudRingGroup = new THREE.Group();
  private cloudClusters: { group: THREE.Group; baseY: number; phase: number }[] = [];
  private palmCrowns: { group: THREE.Group; phase: number }[] = [];
  private marinaBoats: { group: THREE.Group; baseY: number; phase: number }[] = [];
  private fountainDrops: { mesh: THREE.Mesh; baseX: number; baseZ: number; phase: number; dirX: number }[] = [];
  private sunHaloGroup = new THREE.Group();
  private spireGroup = new THREE.Group();
  private futureRings: THREE.Mesh[] = [];
  private starField: THREE.Points;
  private dustField: THREE.Points;
  private floatingShards: { mesh: THREE.Mesh; baseY: number; phase: number; speed: number }[] = [];
  private interactZones: InteractZone[] = [];

  private keys = new Set<string>();
  private yaw = 0;
  private pitch = 0.28;
  private dragging = false;
  private lastPointerX = 0;
  private lastPointerY = 0;
  private playerPos = new THREE.Vector3(0, 0, 16.5);
  private playerVelY = 0;
  private grounded = true;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private currentTarget: HubInteractTarget | null = null;
  private time = 0;
  private restorationBoost = 0;
  private stepTimer = 0;
  private active = true;
  private inputBlocked = false;
  private touchMove = { x: 0, y: 0 };

  private readonly hubRadius = 22.8;
  private readonly coreTrialIds: TrialId[] = ['skybound', 'loopline', 'cubestack'];
  private readonly allPortalIds: TrialId[] = ['skybound', 'loopline', 'cubestack', 'bounce', 'driftcity', 'zombies'];

  constructor(canvas: HTMLCanvasElement, audio: AudioService, getProfile: () => PlayerProfile) {
    this.audio = audio;
    this.getProfile = getProfile;

    // Golden-hour Vice-Sunset daylight sky (GTA-6-inspired coastal palette)
    this.scene.background = new THREE.Color(0x74bdf0);
    this.scene.fog = new THREE.FogExp2(0xffd2b8, 0.0076);

    this.camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 260);

    // Sun-drenched golden-hour coastal lighting rig
    const hemi = new THREE.HemisphereLight(0xcceeff, 0xffd2b8, 1.15);
    this.scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe4bd, 2.0);
    keyLight.position.set(24, 30, 20);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 5;
    keyLight.shadow.camera.far = 85;
    const d = 26;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    this.scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.52);
    rimLight.position.set(-20, 14, -18);
    this.scene.add(rimLight);

    const warmFill = new THREE.DirectionalLight(0xfb7185, 0.58);
    warmFill.position.set(22, 8, -14);
    this.scene.add(warmFill);

    // Procedural PBR textures (sunlit travertine/marble & brushed pearl metal)
    const hexTex = createHexDeckTexture();
    const metalPanelTex = createMetalPanelTexture('#0ea5e9');

    // Shimmering turquoise ocean stretching to the horizon below the island
    this.oceanTex = createOceanRippleTexture();
    const ocean = new THREE.Mesh(
      new THREE.CircleGeometry(210, 48),
      new THREE.MeshStandardMaterial({
        map: this.oceanTex,
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 0.16,
        roughness: 0.18,
        metalness: 0.25,
      })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -11;
    this.scene.add(ocean);

    // Soft white sea-foam ring where the island cliff meets the water
    const foamRing = new THREE.Mesh(
      new THREE.RingGeometry(15.0, 18.2, 56),
      new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.52 })
    );
    foamRing.rotation.x = -Math.PI / 2;
    foamRing.position.y = -10.92;
    this.scene.add(foamRing);

    // Main sun-bleached white-marble coastal resort island deck (expanded 23.5m radius)
    const islandGeo = new THREE.CylinderGeometry(23.5, 22.6, 1.4, 56);
    const deckMat = new THREE.MeshStandardMaterial({
      map: hexTex.map,
      bumpMap: hexTex.bumpMap,
      bumpScale: 0.05,
      color: 0xfefce8,
      roughness: 0.48,
      metalness: 0.12,
    });
    const islandSideMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.42,
      metalness: 0.18,
    });
    const island = new THREE.Mesh(islandGeo, [islandSideMat, deckMat, islandSideMat]);
    island.position.y = -0.7;
    island.receiveShadow = true;
    this.scene.add(island);

    // Sunlit sandstone/coastal cliff taper plunging into the turquoise sea
    const underCone = new THREE.Mesh(
      new THREE.ConeGeometry(21.8, 11.4, 20),
      new THREE.MeshStandardMaterial({ color: 0xd6c3a5, roughness: 0.88, metalness: 0.05, flatShading: true })
    );
    underCone.rotation.x = Math.PI;
    underCone.position.y = -7.0;
    this.scene.add(underCone);

    // Turquoise infinity-pool moat ring framing the expanded outer terrace
    const moatWater = new THREE.Mesh(
      new THREE.RingGeometry(23.0, 24.9, 64),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 0.35,
        roughness: 0.1,
        metalness: 0.35,
        transparent: true,
        opacity: 0.88,
      })
    );
    moatWater.rotation.x = -Math.PI / 2;
    moatWater.position.y = -0.18;
    this.scene.add(moatWater);

    // Outer white-marble infinity lip + bright turquoise deck trim
    const outerLip = new THREE.Mesh(
      new THREE.TorusGeometry(25.0, 0.3, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.18 })
    );
    outerLip.rotation.x = Math.PI / 2;
    outerLip.position.y = -0.08;
    this.scene.add(outerLip);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(23.3, 0.24, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.2,
        metalness: 0.32,
        roughness: 0.25,
      })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.02;
    this.scene.add(rim);

    // Perimeter white coastal boardwalk pylons + crisp guardrail arcs between pylons
    const pylonCount = 16;
    const pylonRadius = 22.7;
    const pylonGeo = new THREE.BoxGeometry(0.32, 1.32, 0.32);
    const pylonMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.18 });
    const pylonCapGeo = new THREE.BoxGeometry(0.36, 0.2, 0.36);
    const railArcGap = 0.026;
    const railArcSpan = (Math.PI * 2) / pylonCount - railArcGap * 2;
    const railTopGeo = new THREE.TorusGeometry(pylonRadius, 0.045, 6, 12, railArcSpan);
    const railMidGeo = new THREE.TorusGeometry(pylonRadius, 0.028, 6, 12, railArcSpan);
    const railMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.14,
      metalness: 0.25,
      roughness: 0.24,
      transparent: true,
      opacity: 0.92,
    });

    for (let i = 0; i < pylonCount; i++) {
      const a = (i / pylonCount) * Math.PI * 2;
      const px = Math.cos(a) * pylonRadius;
      const pz = Math.sin(a) * pylonRadius;
      const pylon = new THREE.Mesh(pylonGeo, pylonMat);
      pylon.position.set(px, 0.66, pz);
      pylon.lookAt(0, 0.66, 0);
      pylon.castShadow = true;
      this.scene.add(pylon);

      const capMat = new THREE.MeshStandardMaterial({
        color: i % 3 === 0 ? 0x06b6d4 : i % 3 === 1 ? 0x8b5cf6 : 0xf59e0b,
        emissive: i % 3 === 0 ? 0x0891b2 : i % 3 === 1 ? 0x7c3aed : 0xd97706,
        emissiveIntensity: 0.55,
      });
      const cap = new THREE.Mesh(pylonCapGeo, capMat);
      cap.position.set(px, 1.42, pz);
      this.scene.add(cap);
      this.pylonCaps.push(capMat);

      const topRail = new THREE.Mesh(railTopGeo, railMat);
      topRail.rotation.set(Math.PI / 2, 0, a + railArcGap);
      topRail.position.y = 0.96;
      this.scene.add(topRail);

      const midRail = new THREE.Mesh(railMidGeo, railMat);
      midRail.rotation.set(Math.PI / 2, 0, a + railArcGap);
      midRail.position.y = 0.56;
      this.scene.add(midRail);
    }

    // Coastal marina pier with wood-plank decking, luxury yacht & 2 bobbing speedboats
    this.buildMarinaPier();

    // Cheerful pastel beach umbrellas + refined coastal cabanas along the outer terrace
    this.buildBeachUmbrellas();
    this.buildCoastalCabanas();

    // 12 stylized tropical palm trees swaying around the expanded coastal terrace
    this.buildPalmTrees();

    // Golden sun-halo disc low on the Vice-Coast horizon
    this.buildSunHalo();

    // Fluffy bright-white daylight cumulus cloud clusters drifting overhead + soft low mist pads
    this.buildDaylightClouds();

    // Concentric coastal marble & turquoise floor inlays
    [4.4, 10.6, 17.6, 20.6].forEach((r, idx) => {
      const inlay = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.09, r + 0.09, 64),
        new THREE.MeshBasicMaterial({
          color: idx === 0 ? 0x0891b2 : idx === 1 ? 0x0ea5e9 : 0x38bdf8,
          transparent: true,
          opacity: idx === 0 ? 0.72 : idx === 3 ? 0.28 : 0.36,
        })
      );
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.y = 0.02;
      this.scene.add(inlay);
    });

    // Grand Arrival Promenade: Spawn Plaza (0,0,16.5) -> white-marble avenue -> Nexus Core (0,0,0)
    const spawnPad = new THREE.Mesh(
      new THREE.CylinderGeometry(2.5, 2.9, 0.1, 36),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.14,
        roughness: 0.28,
        metalness: 0.2,
      })
    );
    spawnPad.position.set(0, 0.05, 16.5);
    spawnPad.receiveShadow = true;
    this.scene.add(spawnPad);

    const spawnRing = new THREE.Mesh(
      new THREE.RingGeometry(2.56, 2.78, 36),
      new THREE.MeshBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.85 })
    );
    spawnRing.rotation.x = -Math.PI / 2;
    spawnRing.position.set(0, 0.025, 16.5);
    this.scene.add(spawnRing);

    // Wide inlaid white-marble central walkway from Spawn Plaza to Core
    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(5.8, 0.04, 12.6),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.34, metalness: 0.14 })
    );
    walkway.position.set(0, 0.02, 9.6);
    walkway.receiveShadow = true;
    this.scene.add(walkway);

    // Radial glowing floor guide strips leading from Spawn Plaza toward the Nexus Core
    this.guideStripMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 0.68,
      roughness: 0.2,
      metalness: 0.35,
      transparent: true,
      opacity: 0.9,
    });
    const centerStrip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.022, 9.6), this.guideStripMat);
    centerStrip.position.set(0, 0.046, 9.4);
    this.scene.add(centerStrip);

    const sideStripGeo = new THREE.BoxGeometry(0.07, 0.018, 9.2);
    [-1.4, 1.4].forEach((ox) => {
      const strip = new THREE.Mesh(sideStripGeo, this.guideStripMat);
      strip.position.set(ox, 0.045, 9.6);
      this.scene.add(strip);
    });

    const chevronLegGeo = new THREE.BoxGeometry(0.09, 0.024, 0.85);
    [5.8, 8.4, 11.0, 13.4].forEach((cz) => {
      const lChev = new THREE.Mesh(chevronLegGeo, this.guideStripMat);
      lChev.position.set(-0.28, 0.048, cz);
      lChev.rotation.y = Math.PI * 0.22;
      const rChev = new THREE.Mesh(chevronLegGeo, this.guideStripMat);
      rChev.position.set(0.28, 0.048, cz);
      rChev.rotation.y = -Math.PI * 0.22;
      this.scene.add(lChev, rChev);
    });

    // Twin symmetrical turquoise infinity reflection pools + coral/gold bollard lights
    this.buildArrivalPromenadeDetails();

    // Central Nexus Core tiered white-marble pedestal
    const pedBase = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 0.35, 8),
      new THREE.MeshStandardMaterial({ map: metalPanelTex, color: 0xf8fafc, roughness: 0.34, metalness: 0.28 })
    );
    pedBase.position.y = 0.175;
    pedBase.receiveShadow = true;
    this.scene.add(pedBase);

    const pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(2.25, 2.75, 0.6, 8),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.35 })
    );
    pedestal.position.y = 0.62;
    pedestal.receiveShadow = true;
    pedestal.castShadow = true;
    this.scene.add(pedestal);

    // Crystalline Spire accents (revealed when Cube Fragment is earned — physical hub transformation!)
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(0.28, 2.8, 4),
        new THREE.MeshStandardMaterial({
          color: 0xfbbf24,
          emissive: 0xd97706,
          emissiveIntensity: 0.72,
          roughness: 0.15,
          metalness: 0.55,
        })
      );
      spire.position.set(Math.cos(ang) * 3.1, 1.5, Math.sin(ang) * 3.1);
      this.spireGroup.add(spire);
    }
    this.spireGroup.visible = false;
    this.scene.add(this.spireGroup);

    // Central Nexus Core crystal + triple gyroscope rings
    this.coreMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(1.18, 0),
      new THREE.MeshStandardMaterial({
        color: 0x0ea5e9,
        emissive: 0x0284c7,
        emissiveIntensity: 0.65,
        roughness: 0.1,
        metalness: 0.45,
      })
    );
    this.coreMesh.position.y = 2.85;
    this.coreMesh.castShadow = true;
    this.scene.add(this.coreMesh);

    this.coreLight = new THREE.PointLight(0x22d3ee, 2.8, 24);
    this.coreLight.position.set(0, 3.5, 0);
    this.scene.add(this.coreLight);

    [1.82, 2.35, 2.88].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.058, 10, 56),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0x06b6d4 : idx === 1 ? 0x7c3aed : 0xf59e0b,
          emissive: idx === 0 ? 0x0891b2 : idx === 1 ? 0x6d28d9 : 0xd97706,
          emissiveIntensity: idx === 2 ? 0.3 : 0.58,
          roughness: 0.18,
          metalness: 0.62,
        })
      );
      ring.position.y = 2.85;
      ring.rotation.x = idx === 0 ? Math.PI * 0.36 : idx === 1 ? Math.PI * 0.64 : Math.PI * 0.5;
      this.scene.add(ring);
      this.coreRings.push(ring);
    });

    // Floating signage above Core
    const coreLabel = createLabelSprite('NEXUS CORE', '3 FRAGMENTS TO RESTORE', '#0284c7');
    coreLabel.position.set(0, 5.9, 0);
    coreLabel.scale.set(4.4, 1.38, 1);
    this.scene.add(coreLabel);

    // Core fragment sockets + energy beams connecting sockets to Core
    const socketConfigs: { id: TrialId; angle: number; color: number }[] = [
      { id: 'skybound', angle: Math.PI * 0.78, color: 0x06b6d4 },
      { id: 'loopline', angle: Math.PI * 0.5, color: 0x7c3aed },
      { id: 'cubestack', angle: Math.PI * 0.22, color: 0xf59e0b },
    ];
    socketConfigs.forEach(({ id, angle, color }) => {
      const pos = new THREE.Vector3(Math.cos(angle) * 2.35, 1.25, Math.sin(angle) * 2.35);
      const sock = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.32, 0),
        new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          emissive: color,
          emissiveIntensity: 0.08,
          roughness: 0.22,
          metalness: 0.45,
        })
      );
      sock.position.copy(pos);
      this.scene.add(sock);
      this.socketMeshes[id] = sock;

      // Energy beam to core
      const target = new THREE.Vector3(0, 2.85, 0);
      const dir = target.clone().sub(pos);
      const len = dir.length();
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.048, 0.048, len, 8),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.0 })
      );
      beam.position.copy(pos).addScaledVector(dir, 0.5);
      beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
      this.scene.add(beam);
      this.socketBeams[id] = beam;
    });

    this.interactZones.push({
      position: new THREE.Vector3(0, 0, 0),
      radius: 4.3,
      getTarget: () => {
        const p = this.getProfile();
        const count = (['skybound', 'loopline', 'cubestack'] as TrialId[]).filter((id) => p.fragments[id]).length;
        if (p.nexusRestored) {
          return {
            kind: 'core',
            title: 'Nexus Core (Restored)',
            subtitle: 'All 3 Core Fragments are synchronized. Replay any trial for Gold medals!',
            actionLabel: 'View Finale',
            ready: true,
            restored: true,
          };
        }
        if (count >= 3) {
          return {
            kind: 'core',
            title: 'Restore Nexus Core',
            subtitle: 'All 3 Core Fragments recovered! Press E to reactivate the Nexus.',
            actionLabel: 'Restore Core',
            ready: true,
            restored: false,
          };
        }
        return {
          kind: 'core',
          title: `Nexus Core (${count}/3 Fragments)`,
          subtitle: 'Complete Skybound Circuit, Loopline, and Cube Stack to restore the Core.',
          actionLabel: 'Open Library',
          ready: false,
          restored: false,
        };
      },
    });

    // Clean symmetric Semi-Circle Portal Promenade — every portal faces (0, 0, 4) visibly
    const faceTarget = new THREE.Vector3(0, 0, 4);
    const portalLayouts: { id: TrialId; pos: THREE.Vector3 }[] = [
      { id: 'driftcity', pos: new THREE.Vector3(0, 0, -14.8) },
      { id: 'zombies', pos: new THREE.Vector3(-10.6, 0, -11.4) },
      { id: 'skybound', pos: new THREE.Vector3(10.6, 0, -11.4) },
      { id: 'loopline', pos: new THREE.Vector3(-15.8, 0, -2.6) },
      { id: 'cubestack', pos: new THREE.Vector3(15.8, 0, -2.6) },
      { id: 'bounce', pos: new THREE.Vector3(13.2, 0, 7.6) },
    ];
    portalLayouts.forEach(({ id, pos }) => {
      const rotY = Math.atan2(faceTarget.x - pos.x, faceTarget.z - pos.z);
      this.buildPortal(id, pos, rotY, metalPanelTex);
    });

    // Tidy Side Stations on the south boardwalk arc with generous clearance
    this.buildStation(new THREE.Vector3(-9.5, 0, 12.2), 0x0284c7, 'CHALLENGE BOARD', 'LIBRARY & RECORDS', () => ({
      kind: 'board',
      title: 'Challenge Board',
      subtitle: 'Browse all trials, best medals, search, and launch any mode.',
      actionLabel: 'Open Library',
    }));
    this.buildStation(new THREE.Vector3(9.5, 0, 12.2), 0xd97706, 'AVATAR STATION', 'COLORS & COSMETICS', () => ({
      kind: 'avatar',
      title: 'Avatar Station',
      subtitle: 'Customize your Explorer suit color and unlock accessories with Lab Tokens.',
      actionLabel: 'Customize',
    }));
    this.buildStation(new THREE.Vector3(-13.2, 0, 7.6), 0x7c3aed, 'TROPHY GALLERY', 'MEDALS & ACHIEVEMENTS', () => ({
      kind: 'trophy',
      title: 'Trophy Gallery',
      subtitle: `Earned ${this.getProfile().achievements.length}/10 achievements & trial medals.`,
      actionLabel: 'View Profile',
    }));

    // Future Portal Ring (kept cleanly clear of all 6 live portals)
    FUTURE_EXPERIENCES.slice(0, 3).forEach((exp, idx) => {
      const ang = -Math.PI * 0.72 + idx * (Math.PI * 0.22);
      const pos = new THREE.Vector3(Math.cos(ang) * 20.1, 0.2, Math.sin(ang) * 20.1);
      if (portalLayouts.some((p) => pos.distanceTo(p.pos) < 5.6)) return;
      const g = new THREE.Group();
      g.position.copy(pos);
      g.lookAt(0, 0.2, 0);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.1, 0.1, 8, 28),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.45, metalness: 0.3 })
      );
      ring.position.y = 1.5;
      g.add(ring);
      this.futureRings.push(ring);
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.95, 1.2, 0.28, 12),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.42 })
      );
      base.position.y = 0.14;
      g.add(base);
      const sign = createLabelSprite(exp.title.toUpperCase(), 'EXPANSION • LOCKED', '#64748b');
      sign.position.set(0, 3.25, 0);
      sign.scale.set(3.4, 1.06, 1);
      g.add(sign);
      this.scene.add(g);
      this.interactZones.push({
        position: pos.clone(),
        radius: 2.6,
        getTarget: () => ({
          kind: 'future',
          title: `${exp.title} (Locked)`,
          subtitle: exp.summary,
          actionLabel: 'Roadmap Info',
          genre: exp.genre,
        }),
      });
    });

    // Distant sunlit pastel coastal skyline towers & tropical rock islands
    this.buildCoastalHorizon();

    // Ambient floating coastal crystals
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rad = 26.4 + (i % 3) * 3.8;
      const shard = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24 + (i % 2) * 0.13, 0),
        new THREE.MeshStandardMaterial({
          color: i % 3 === 0 ? 0x06b6d4 : i % 3 === 1 ? 0x8b5cf6 : 0xf59e0b,
          emissive: i % 3 === 0 ? 0x0891b2 : i % 3 === 1 ? 0x7c3aed : 0xd97706,
          emissiveIntensity: 0.65,
          roughness: 0.15,
          metalness: 0.35,
        })
      );
      const baseY = 1.8 + (i % 4) * 1.25;
      shard.position.set(Math.cos(a) * rad, baseY, Math.sin(a) * rad);
      this.scene.add(shard);
      this.floatingShards.push({ mesh: shard, baseY, phase: i * 0.85, speed: 0.85 + (i % 3) * 0.25 });
    }

    // Subtle sunlit high-altitude sparkle layer (kept as starField field name)
    const starCount = 240;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const dist = 55 + Math.random() * 48;
      starPositions[i * 3] = dist * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = Math.abs(dist * Math.cos(phi)) + 4;
      starPositions[i * 3 + 2] = dist * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    this.starField = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xffffff, size: 0.35, transparent: true, opacity: 0.42 })
    );
    this.scene.add(this.starField);

    // Warm golden sea-breeze dust motes drifting across the plaza
    const dustCount = 110;
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const ang = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 17;
      dustPos[i * 3] = Math.cos(ang) * r;
      dustPos[i * 3 + 1] = 0.8 + Math.random() * 9.5;
      dustPos[i * 3 + 2] = Math.sin(ang) * r;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    this.dustField = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({ color: 0xfef3c7, size: 0.14, transparent: true, opacity: 0.65 })
    );
    this.scene.add(this.dustField);

    // Stylized Fortnite-inspired Explorer avatar
    const prof = this.getProfile();
    this.avatar = new ExplorerAvatar(prof.cosmetics.color, prof.cosmetics.accessory);
    this.avatar.root.position.copy(this.playerPos);
    this.scene.add(this.avatar.root);

    this.bindInput(canvas);
    this.syncVisualsFromProfile();
  }

  private buildArrivalPromenadeDetails(): void {
    const copingMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.16 });
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.42,
      roughness: 0.08,
      metalness: 0.38,
      transparent: true,
      opacity: 0.9,
    });
    const bollardBodyMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.25 });
    const coralGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.9,
    });
    const goldGlowMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.95,
    });

    const poolLen = 8.4;
    const poolW = 2.15;
    const poolZ = 9.5;
    const bollardGeo = new THREE.CylinderGeometry(0.11, 0.14, 0.62, 10);
    const bulbGeo = new THREE.SphereGeometry(0.11, 10, 10);

    // Twin symmetrical turquoise infinity reflection pools + animated fountain jets
    [-4.35, 4.35].forEach((px, poolIdx) => {
      const coping = new THREE.Mesh(new THREE.BoxGeometry(poolW + 0.46, 0.16, poolLen + 0.46), copingMat);
      coping.position.set(px, 0.08, poolZ);
      coping.receiveShadow = true;
      coping.castShadow = true;
      this.scene.add(coping);

      const water = new THREE.Mesh(new THREE.BoxGeometry(poolW, 0.12, poolLen), waterMat);
      water.position.set(px, 0.125, poolZ);
      this.scene.add(water);

      const jetMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.72,
      });
      const dropGeo = new THREE.SphereGeometry(0.085, 6, 6);
      const nozzleGeo = new THREE.CylinderGeometry(0.16, 0.22, 0.16, 10);
      const dirX = poolIdx === 0 ? 1 : -1;

      [7.1, 9.5, 11.9].forEach((jz, jIdx) => {
        const nozzle = new THREE.Mesh(nozzleGeo, copingMat);
        nozzle.position.set(px, 0.22, jz);
        this.scene.add(nozzle);

        // Translucent arching water jet ribbon toward the walkway
        const arc = new THREE.Mesh(
          new THREE.TorusGeometry(0.68, 0.045, 6, 14, Math.PI),
          jetMat
        );
        arc.position.set(px + dirX * 0.42, 0.24, jz);
        arc.rotation.y = dirX > 0 ? 0 : Math.PI;
        this.scene.add(arc);

        // Animated rising splash droplets
        for (let d = 0; d < 4; d++) {
          const drop = new THREE.Mesh(dropGeo, jetMat);
          const phase = jIdx * 0.9 + d * 0.25 + poolIdx * 1.3;
          drop.position.set(px, 0.4, jz);
          this.scene.add(drop);
          this.fountainDrops.push({ mesh: drop, baseX: px, baseZ: jz, phase, dirX });
        }
      });
    });

    // Warm coral & gold bollard lights aligned along both sides of the promenade walkway
    [5.8, 8.2, 10.6, 13.0, 15.2].forEach((bz, idx) => {
      [-2.75, 2.75].forEach((bx) => {
        const post = new THREE.Mesh(bollardGeo, bollardBodyMat);
        post.position.set(bx, 0.31, bz);
        post.castShadow = true;
        this.scene.add(post);

        const bulb = new THREE.Mesh(bulbGeo, idx % 2 === 0 ? goldGlowMat : coralGlowMat);
        bulb.position.set(bx, 0.68, bz);
        this.scene.add(bulb);
      });
    });

    // Aligned symmetrical rows of swaying tropical palm trees flanking the reflection pools
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.88, metalness: 0.02 });
    const planterMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.1 });
    const turfMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85, metalness: 0.0 });
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65, metalness: 0.04 });
    const frondLightMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.6, metalness: 0.04 });

    const trunkSegGeo = new THREE.CylinderGeometry(0.14, 0.2, 0.82, 7);
    const planterGeo = new THREE.CylinderGeometry(0.68, 0.78, 0.28, 8);
    const turfGeo = new THREE.CylinderGeometry(0.6, 0.6, 0.08, 8);
    const frondGeo = new THREE.BoxGeometry(0.38, 0.055, 2.05);

    [6.6, 11.2, 15.6].forEach((pz, rowIdx) => {
      [-6.5, 6.5].forEach((px, sideIdx) => {
        const g = new THREE.Group();
        g.position.set(px, 0, pz);
        // Gentle outward tilt away from the central sightline so the Core & Drift City arch stay framed cleanly
        g.rotation.y = sideIdx === 0 ? Math.PI * 0.5 : -Math.PI * 0.5;

        const planter = new THREE.Mesh(planterGeo, planterMat);
        planter.position.y = 0.14;
        g.add(planter);
        const turf = new THREE.Mesh(turfGeo, turfMat);
        turf.position.y = 0.3;
        g.add(turf);

        let cy = 0.36;
        let cz = 0;
        for (let s = 0; s < 5; s++) {
          const t = s / 5;
          const seg = new THREE.Mesh(trunkSegGeo, trunkMat);
          const sc = 1 - t * 0.32;
          seg.scale.set(sc, 1.0, sc);
          seg.position.set(0, cy + 0.34, cz);
          const lean = 0.06 + t * 0.12;
          seg.rotation.x = lean;
          seg.castShadow = true;
          g.add(seg);
          cy += 0.72 * Math.cos(lean);
          cz += 0.72 * Math.sin(lean);
        }

        const crown = new THREE.Group();
        crown.position.set(0, cy + 0.05, cz);
        for (let f = 0; f < 7; f++) {
          const fa = (f / 7) * Math.PI * 2 + rowIdx * 0.4;
          const holder = new THREE.Group();
          holder.rotation.y = fa;
          const frond = new THREE.Mesh(frondGeo, f % 2 === 0 ? frondMat : frondLightMat);
          frond.position.set(0, 0.04, 0.96);
          frond.rotation.x = 0.36 + (f % 2) * 0.12;
          frond.castShadow = true;
          holder.add(frond);
          crown.add(holder);
        }
        g.add(crown);
        this.palmCrowns.push({ group: crown, phase: rowIdx * 1.1 + sideIdx * 1.7 });
        this.scene.add(g);
      });
    });
  }

  private buildMarinaPier(): void {
    const boardwalkTex = createBoardwalkTexture();
    boardwalkTex.wrapS = THREE.RepeatWrapping;
    boardwalkTex.wrapT = THREE.RepeatWrapping;
    boardwalkTex.repeat.set(3, 1);
    const woodMat = new THREE.MeshStandardMaterial({ map: boardwalkTex, roughness: 0.72, metalness: 0.05 });
    const postMat = new THREE.MeshStandardMaterial({ color: 0xd6c3a5, roughness: 0.85, metalness: 0.02 });
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.26 });
    const deckTeakMat = new THREE.MeshStandardMaterial({ color: 0xd9b382, roughness: 0.62, metalness: 0.05 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.1, metalness: 0.82 });
    const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.28, metalness: 0.35 });
    const cyanGlowMat = new THREE.MeshStandardMaterial({ color: 0x67e8f9, emissive: 0x06b6d4, emissiveIntensity: 0.75 });
    const coralMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.28, metalness: 0.35 });
    const lampMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xfbbf24, emissiveIntensity: 0.8 });

    const pierGroup = new THREE.Group();
    const pierAngle = 0.28;
    pierGroup.rotation.y = -pierAngle;

    // Boardwalk deck jutting out over the turquoise sea
    const deck = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.35, 3.6), woodMat);
    deck.position.set(29.2, -0.35, 0);
    deck.receiveShadow = true;
    deck.castShadow = true;
    pierGroup.add(deck);

    // Side trim rails
    [-1.72, 1.72].forEach((zOff) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(12.2, 0.22, 0.18), whiteMat);
      curb.position.set(29.2, -0.1, zOff);
      pierGroup.add(curb);
    });

    // Vertical support pilings plunging to the ocean floor + glowing bollards
    const pilingGeo = new THREE.CylinderGeometry(0.18, 0.22, 11.2, 8);
    [25.2, 29.0, 33.0, 35.0].forEach((px) => {
      [-1.55, 1.55].forEach((pz) => {
        const piling = new THREE.Mesh(pilingGeo, postMat);
        piling.position.set(px, -5.8, pz);
        pierGroup.add(piling);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.24, 8), lampMat);
        cap.position.set(px, 0.35, pz);
        pierGroup.add(cap);
      });
    });

    // Docked floating pontoon stairs leading visually down to the water level
    const dockDeck = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.32, 6.4), woodMat);
    dockDeck.position.set(34.5, -10.55, 0);
    pierGroup.add(dockDeck);

    // 2 sleek white speedboats / jet-skis gently bobbing beside the pier
    const buildBoat = (x: number, z: number, rotY: number, stripeMat: THREE.MeshStandardMaterial, phase: number) => {
      const boat = new THREE.Group();
      boat.position.set(x, -10.65, z);
      boat.rotation.y = rotY;

      const hull = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.72, 1.75), whiteMat);
      hull.position.y = 0.25;
      hull.castShadow = true;
      boat.add(hull);

      const bow = new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.85, 4), whiteMat);
      bow.rotation.z = -Math.PI / 2;
      bow.rotation.x = Math.PI * 0.25;
      bow.scale.set(0.76, 1.0, 1.28);
      bow.position.set(3.0, 0.28, 0);
      boat.add(bow);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.14, 1.82), stripeMat);
      stripe.position.y = 0.36;
      boat.add(stripe);

      const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.55, 1.38), glassMat);
      windshield.position.set(0.55, 0.75, 0);
      windshield.rotation.z = -0.35;
      boat.add(windshield);

      const wake = new THREE.Mesh(
        new THREE.RingGeometry(1.8, 2.5, 20),
        new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.48 })
      );
      wake.rotation.x = -Math.PI / 2;
      wake.scale.set(1.5, 0.8, 1);
      wake.position.y = -0.22;
      boat.add(wake);

      pierGroup.add(boat);
      this.marinaBoats.push({ group: boat, baseY: -10.65, phase });
    };

    buildBoat(31.8, -4.4, 0.08, cyanMat, 0.4);
    buildBoat(32.2, 4.4, -0.06, coralMat, 2.1);

    // Sleek multi-deck white luxury yacht docked beyond the pontoon
    const yacht = new THREE.Group();
    yacht.position.set(42.5, -10.55, -2.2);
    yacht.rotation.y = Math.PI * 0.46;

    const yHull = new THREE.Mesh(new THREE.BoxGeometry(12.2, 1.85, 4.0), whiteMat);
    yHull.position.y = 0.85;
    yHull.castShadow = true;
    yacht.add(yHull);

    const yBow = new THREE.Mesh(new THREE.ConeGeometry(2.15, 4.4, 4), whiteMat);
    yBow.rotation.z = -Math.PI / 2;
    yBow.rotation.x = Math.PI * 0.25;
    yBow.scale.set(0.82, 1.0, 1.3);
    yBow.position.set(8.2, 0.92, 0);
    yacht.add(yBow);

    // Glowing cyan waterline accent strip
    const yWaterline = new THREE.Mesh(new THREE.BoxGeometry(12.0, 0.18, 4.12), cyanGlowMat);
    yWaterline.position.y = 0.22;
    yacht.add(yWaterline);

    // Teak aft deck + main panoramic cabin
    const yDeck = new THREE.Mesh(new THREE.BoxGeometry(4.0, 0.12, 3.6), deckTeakMat);
    yDeck.position.set(-4.0, 1.82, 0);
    yacht.add(yDeck);

    const yCabin = new THREE.Mesh(new THREE.BoxGeometry(7.6, 1.65, 3.35), whiteMat);
    yCabin.position.set(0.6, 2.55, 0);
    yCabin.castShadow = true;
    yacht.add(yCabin);

    const yWindows = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.72, 3.45), glassMat);
    yWindows.position.set(0.8, 2.68, 0);
    yacht.add(yWindows);

    // Upper flybridge sun deck + radar mast
    const yBridge = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.05, 2.65), whiteMat);
    yBridge.position.set(-0.2, 3.85, 0);
    yacht.add(yBridge);

    const yBridgeGlass = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.42, 2.75), glassMat);
    yBridgeGlass.position.set(0.05, 3.92, 0);
    yacht.add(yBridgeGlass);

    const yMast = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 2.2, 8), whiteMat);
    yMast.position.set(-0.5, 5.25, 0);
    yMast.rotation.z = 0.24;
    yacht.add(yMast);

    const yBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), lampMat);
    yBeacon.position.set(-0.78, 6.28, 0);
    yacht.add(yBeacon);

    const yWake = new THREE.Mesh(
      new THREE.RingGeometry(4.8, 6.0, 28),
      new THREE.MeshBasicMaterial({ color: 0xf0f9ff, transparent: true, opacity: 0.44 })
    );
    yWake.rotation.x = -Math.PI / 2;
    yWake.scale.set(1.55, 0.78, 1);
    yWake.position.y = -0.32;
    yacht.add(yWake);

    pierGroup.add(yacht);
    this.marinaBoats.push({ group: yacht, baseY: -10.55, phase: 1.25 });

    this.scene.add(pierGroup);
  }

  private buildCoastalCabanas(): void {
    const postMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.18 });
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xe7d3b3, roughness: 0.78 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0xfff7ed, roughness: 0.65 });
    const trimCoral = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.55 });
    const trimCyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.55 });
    const bedMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 });

    const configs = [
      { x: -16.8, z: 12.6, rotY: 2.25, trim: trimCoral },
      { x: 16.8, z: 12.6, rotY: -2.25, trim: trimCyan },
    ];
    configs.forEach(({ x, z, rotY, trim }) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      g.rotation.y = rotY;

      const base = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 2.8), deckMat);
      base.position.y = 0.08;
      base.receiveShadow = true;
      g.add(base);

      [[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.55, 0.14), postMat);
        post.position.set(px, 1.35, pz);
        post.castShadow = true;
        g.add(post);
      });

      const roof = new THREE.Mesh(new THREE.BoxGeometry(3.7, 0.18, 3.1), canopyMat);
      roof.position.y = 2.65;
      roof.castShadow = true;
      g.add(roof);

      const valence = new THREE.Mesh(new THREE.BoxGeometry(3.76, 0.22, 0.08), trim);
      valence.position.set(0, 2.52, 1.54);
      g.add(valence);

      [-0.78, 0.78].forEach((bx) => {
        const bed = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.22, 1.95), bedMat);
        bed.position.set(bx, 0.27, 0.05);
        bed.receiveShadow = true;
        g.add(bed);
        const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.16, 0.42), trim);
        pillow.position.set(bx, 0.42, -0.68);
        g.add(pillow);
      });

      this.scene.add(g);
    });
  }

  private buildSunHalo(): void {
    this.sunHaloGroup.position.set(0, 14, -145);

    const sunCore = new THREE.Mesh(
      new THREE.CircleGeometry(14, 36),
      new THREE.MeshBasicMaterial({ color: 0xfff7ed, fog: false, transparent: true, opacity: 0.94 })
    );
    this.sunHaloGroup.add(sunCore);

    const innerHalo = new THREE.Mesh(
      new THREE.CircleGeometry(24, 36),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, fog: false, transparent: true, opacity: 0.36, depthWrite: false })
    );
    innerHalo.position.z = -0.5;
    this.sunHaloGroup.add(innerHalo);

    const outerHalo = new THREE.Mesh(
      new THREE.CircleGeometry(38, 36),
      new THREE.MeshBasicMaterial({ color: 0xfb7185, fog: false, transparent: true, opacity: 0.16, depthWrite: false })
    );
    outerHalo.position.z = -1.0;
    this.sunHaloGroup.add(outerHalo);

    this.scene.add(this.sunHaloGroup);
  }

  private buildBeachUmbrellas(): void {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.35 });
    const matBase = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.9 });
    const canopyColors = [0xfb7185, 0x22d3ee, 0xfbbf24, 0xa78bfa, 0x34d399];
    const poleGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8);
    const canopyGeo = new THREE.ConeGeometry(1.85, 0.72, 10);
    const loungerGeo = new THREE.BoxGeometry(1.4, 0.12, 0.72);

    const angles = [0.24, 1.05, 1.98, 2.38, 3.85];
    angles.forEach((ang, idx) => {
      const r = 20.9;
      const g = new THREE.Group();
      g.position.set(Math.cos(ang) * r, 0, Math.sin(ang) * r);
      g.rotation.y = -ang + Math.PI * 0.5;

      const pole = new THREE.Mesh(poleGeo, poleMat);
      pole.position.y = 1.3;
      pole.castShadow = true;
      g.add(pole);

      const canopy = new THREE.Mesh(
        canopyGeo,
        new THREE.MeshStandardMaterial({ color: canopyColors[idx % canopyColors.length], roughness: 0.62 })
      );
      canopy.position.y = 2.65;
      canopy.castShadow = true;
      g.add(canopy);

      const lounger = new THREE.Mesh(loungerGeo, matBase);
      lounger.position.set(0, 0.08, 0.95);
      lounger.receiveShadow = true;
      g.add(lounger);

      this.scene.add(g);
    });
  }

  private buildPalmTrees(): void {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0xa16207, roughness: 0.88, metalness: 0.02 });
    const planterMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.1 });
    const turfMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.85, metalness: 0.0 });
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65, metalness: 0.04 });
    const frondLightMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.6, metalness: 0.04 });

    const trunkSegGeo = new THREE.CylinderGeometry(0.16, 0.23, 0.92, 7);
    const planterGeo = new THREE.CylinderGeometry(0.75, 0.85, 0.32, 8);
    const turfGeo = new THREE.CylinderGeometry(0.68, 0.68, 0.08, 8);
    const frondGeo = new THREE.BoxGeometry(0.42, 0.06, 2.25);

    // Placed along the expanded outer resort terrace rim, avoiding marina pier & spawn camera line
    const palmAngles = [0.05, 0.88, 1.24, 1.92, 2.38, 2.86, 3.35, 3.85, 4.35, 4.92, 5.45, 5.98];
    palmAngles.forEach((ang, idx) => {
      const r = 23.95;
      const g = new THREE.Group();
      g.position.set(Math.cos(ang) * r, -0.05, Math.sin(ang) * r);
      // Slight lean outward over the infinity moat
      const outDir = ang + (idx % 2 === 0 ? 0.15 : -0.15);
      g.rotation.y = -outDir + Math.PI * 0.5;

      const planter = new THREE.Mesh(planterGeo, planterMat);
      planter.position.y = 0.16;
      g.add(planter);
      const turf = new THREE.Mesh(turfGeo, turfMat);
      turf.position.y = 0.34;
      g.add(turf);

      const segCount = 5 + (idx % 2);
      let cx = 0;
      let cy = 0.4;
      let cz = 0;
      for (let s = 0; s < segCount; s++) {
        const t = s / segCount;
        const seg = new THREE.Mesh(trunkSegGeo, trunkMat);
        const sc = 1 - t * 0.34;
        seg.scale.set(sc, 1.0, sc);
        seg.position.set(cx, cy + 0.38, cz);
        const lean = 0.08 + t * 0.16;
        seg.rotation.x = lean;
        seg.castShadow = true;
        g.add(seg);
        cy += 0.78 * Math.cos(lean);
        cz += 0.78 * Math.sin(lean);
      }

      const crown = new THREE.Group();
      crown.position.set(cx, cy + 0.06, cz);
      const frondCount = 7;
      for (let f = 0; f < frondCount; f++) {
        const fa = (f / frondCount) * Math.PI * 2 + idx * 0.3;
        const frondHolder = new THREE.Group();
        frondHolder.rotation.y = fa;
        const frond = new THREE.Mesh(frondGeo, f % 2 === 0 ? frondMat : frondLightMat);
        frond.position.set(0, 0.05, 1.05);
        frond.rotation.x = 0.36 + (f % 2) * 0.12;
        frond.castShadow = true;
        frondHolder.add(frond);
        crown.add(frondHolder);
      }
      g.add(crown);
      this.palmCrowns.push({ group: crown, phase: idx * 0.9 });
      this.scene.add(g);
    });
  }

  private buildDaylightClouds(): void {
    const cloudGeo = new THREE.DodecahedronGeometry(1, 1);
    const cloudMats = [
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xe0f2fe,
        emissiveIntensity: 0.25,
        roughness: 0.95,
        metalness: 0.0,
        transparent: true,
        opacity: 0.92,
      }),
      new THREE.MeshStandardMaterial({
        color: 0xf0f9ff,
        emissive: 0xbae6fd,
        emissiveIntensity: 0.22,
        roughness: 0.95,
        metalness: 0.0,
        transparent: true,
        opacity: 0.78,
        depthWrite: false,
      }),
    ];

    // Upper cumulus clouds drifting across the sunny sky
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + (i % 2) * 0.18;
      const ringRadius = 32 + (i % 3) * 14;
      const baseY = 17 + (i % 4) * 3.4;
      const cluster = new THREE.Group();
      const mat = cloudMats[0];
      for (let p = 0; p < 4; p++) {
        const puff = new THREE.Mesh(cloudGeo, mat);
        const sx = p === 0 ? 4.8 : 2.8 + (p % 2) * 0.9;
        const sy = p === 0 ? 1.85 : 1.3;
        const sz = p === 0 ? 3.2 : 2.2;
        puff.scale.set(sx, sy, sz);
        puff.position.set(
          p === 0 ? 0 : p === 1 ? -3.1 : p === 2 ? 3.2 : 0.4,
          p === 0 ? 0.3 : p === 3 ? 0.95 : -0.15,
          p === 0 ? 0 : p === 1 ? 0.5 : p === 2 ? -0.45 : -0.2
        );
        cluster.add(puff);
      }
      cluster.position.set(Math.cos(ang) * ringRadius, baseY, Math.sin(ang) * ringRadius);
      cluster.rotation.y = -ang + Math.PI * 0.5;
      this.cloudRingGroup.add(cluster);
      this.cloudClusters.push({ group: cluster, baseY, phase: i * 0.65 });
    }

    // Soft bright mist pads drifting gently below the expanded island rim for floating-world scale
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + 0.25;
      const ringRadius = 26 + (i % 3) * 5;
      const baseY = -5.4 - (i % 3) * 1.4;
      const cluster = new THREE.Group();
      const mat = cloudMats[1];
      for (let p = 0; p < 3; p++) {
        const puff = new THREE.Mesh(cloudGeo, mat);
        puff.scale.set(p === 0 ? 4.0 : 2.5, p === 0 ? 0.72 : 0.55, p === 0 ? 2.6 : 1.9);
        puff.position.set(p === 0 ? 0 : p === 1 ? -2.3 : 2.4, p === 0 ? 0 : -0.12, p === 0 ? 0 : 0.4);
        cluster.add(puff);
      }
      cluster.position.set(Math.cos(ang) * ringRadius, baseY, Math.sin(ang) * ringRadius);
      cluster.rotation.y = -ang + Math.PI * 0.5;
      this.cloudRingGroup.add(cluster);
      this.cloudClusters.push({ group: cluster, baseY, phase: i * 0.8 + 1.4 });
    }

    this.scene.add(this.cloudRingGroup);
  }

  private buildCoastalHorizon(): void {
    const sandMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.92 });
    const rockMat = new THREE.MeshStandardMaterial({ color: 0xd6c3a5, roughness: 0.88, flatShading: true });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.82, flatShading: true });
    const crownTrimMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.35,
      roughness: 0.3,
    });

    const facadeDefs = [
      { base: '#f472b6', lit: '#fde68a' },
      { base: '#38bdf8', lit: '#e0f2fe' },
      { base: '#fde68a', lit: '#fff7ed' },
      { base: '#34d399', lit: '#fef3c7' },
      { base: '#fb7185', lit: '#ffedd5' },
      { base: '#a78bfa', lit: '#e0f2fe' },
    ];
    const towerMats = facadeDefs.map(({ base, lit }) => {
      const tex = createSkyscraperTexture(base, lit);
      return new THREE.MeshStandardMaterial({
        map: tex,
        roughness: 0.32,
        metalness: 0.28,
      });
    });

    const islands = [
      { x: -58, z: -56, r: 12.0, count: 4 },
      { x: 58, z: -56, r: 12.5, count: 4 },
      { x: -28, z: -82, r: 11.5, count: 4 },
      { x: 28, z: -84, r: 11.5, count: 4 },
      { x: -74, z: 8, r: 9.5, count: 2 },
      { x: 74, z: 12, r: 10.0, count: 2 },
    ];

    islands.forEach((isl, idx) => {
      const g = new THREE.Group();
      g.position.set(isl.x, -11, isl.z);

      const beach = new THREE.Mesh(new THREE.CylinderGeometry(isl.r, isl.r * 1.18, 2.2, 12), sandMat);
      beach.position.y = 1.0;
      g.add(beach);

      const mound = new THREE.Mesh(new THREE.ConeGeometry(isl.r * 0.72, isl.r * 0.65, 8), rockMat);
      mound.position.set(0, 2.2 + isl.r * 0.25, 0);
      g.add(mound);

      const greenCap = new THREE.Mesh(new THREE.ConeGeometry(isl.r * 0.56, 2.2, 8), foliageMat);
      greenCap.position.set(0, 2.15, 0);
      g.add(greenCap);

      for (let t = 0; t < isl.count; t++) {
        const w = 3.2 + ((idx + t) % 3) * 0.9;
        const d = 3.2 + ((idx + t + 1) % 3) * 0.75;
        const h = 14.0 + ((idx * 3 + t * 5) % 4) * 5.2;
        const tower = new THREE.Mesh(
          new THREE.BoxGeometry(w, h, d),
          towerMats[(idx * 2 + t) % towerMats.length]
        );
        const ox = (t - (isl.count - 1) * 0.5) * 4.8;
        const oz = (t % 2 === 0 ? -1 : 1) * 2.1;
        tower.position.set(ox, 2.0 + h * 0.5, oz);
        g.add(tower);

        // Stepped Art-Deco crown cap + subtle golden rim
        const crown = new THREE.Mesh(new THREE.BoxGeometry(w * 0.72, 1.4, d * 0.72), crownTrimMat);
        crown.position.set(ox, 2.0 + h + 0.7, oz);
        g.add(crown);
      }

      this.scene.add(g);
    });
  }

  private buildPortal(id: TrialId, pos: THREE.Vector3, rotY: number, metalTex: THREE.CanvasTexture): void {
    const manifest = TRIAL_MANIFESTS[id];
    const g = new THREE.Group();
    g.position.copy(pos);
    g.rotation.y = rotY;

    // Stepped sunlit white-marble octagonal base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(2.45, 2.95, 0.36, 8),
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0xf8fafc, roughness: 0.3, metalness: 0.28 })
    );
    base.position.y = 0.18;
    base.receiveShadow = true;
    g.add(base);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.3 });
    const lp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 4.35, 0.58), pillarMat);
    lp.position.set(-2.08, 2.18, 0);
    lp.castShadow = true;
    const rp = lp.clone();
    rp.position.x = 2.08;
    g.add(lp, rp);

    // DISTINCT silhouette per game
    if (id === 'skybound') {
      const wingGeo = new THREE.BoxGeometry(1.15, 0.24, 0.32);
      const wingMat = new THREE.MeshStandardMaterial({
        color: manifest.accentHex,
        emissive: manifest.accentHex,
        emissiveIntensity: 0.5,
      });
      const lw = new THREE.Mesh(wingGeo, wingMat);
      lw.position.set(-2.55, 3.6, 0);
      lw.rotation.z = 0.5;
      const rw = new THREE.Mesh(wingGeo, wingMat);
      rw.position.set(2.55, 3.6, 0);
      rw.rotation.z = -0.5;
      g.add(lw, rw);
    } else if (id === 'loopline') {
      const outer = new THREE.Mesh(
        new THREE.TorusGeometry(2.15, 0.085, 10, 48),
        new THREE.MeshStandardMaterial({ color: 0xa855f7, emissive: 0x7c3aed, emissiveIntensity: 0.55 })
      );
      outer.position.y = 2.35;
      g.add(outer);
      this.portalExtraRings.push(outer);
    } else if (id === 'cubestack') {
      const cubeMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xd97706,
        emissiveIntensity: 0.55,
      });
      [[-0.3, 0], [0.3, 0], [0, 0.38]].forEach(([dx, dy]) => {
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), cubeMat);
        c.position.set(dx, 4.95 + dy, 0);
        g.add(c);
      });
    } else if (id === 'bounce') {
      // Twin angled physics bumper deflector fins + bouncing reactor orb crown
      const bumperMat = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 0.6,
      });
      const lb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 0.28), bumperMat);
      lb.position.set(-1.35, 4.75, 0);
      lb.rotation.z = 0.42;
      const rb = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.2, 0.28), bumperMat);
      rb.position.set(1.35, 4.75, 0);
      rb.rotation.z = -0.42;
      const orb = new THREE.Mesh(
        new THREE.SphereGeometry(0.3, 14, 14),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
      );
      orb.position.set(0, 5.15, 0);
      g.add(lb, rb, orb);
    } else if (id === 'driftcity') {
      // Bold coastal archway crown with stylized mini sports-car silhouette
      const orangeMat = new THREE.MeshStandardMaterial({
        color: 0xf97316,
        emissive: 0xea580c,
        emissiveIntensity: 0.62,
      });
      const arch = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.095, 10, 40, Math.PI), orangeMat);
      arch.position.y = 2.45;
      g.add(arch);

      const carGroup = new THREE.Group();
      carGroup.position.set(0, 4.98, 0);
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.28, 0.66), orangeMat);
      const cabin = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.22, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.18, metalness: 0.72 })
      );
      cabin.position.set(-0.08, 0.22, 0);
      const spoiler = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.68), pillarMat);
      spoiler.position.set(-0.62, 0.22, 0);
      const wheelGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.1, 10);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
      [[-0.42, -0.34], [0.42, -0.34], [-0.42, 0.34], [0.42, 0.34]].forEach(([wx, wz]) => {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, -0.1, wz);
        carGroup.add(w);
      });
      carGroup.add(body, cabin, spoiler);
      g.add(carGroup);
    } else if (id === 'zombies') {
      // Emerald / sunset-coral plasma blaster silhouette crown
      const emeraldMat = new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x059669,
        emissiveIntensity: 0.72,
      });
      const coralMat = new THREE.MeshStandardMaterial({
        color: 0xfb7185,
        emissive: 0xf43f5e,
        emissiveIntensity: 0.65,
      });
      const blaster = new THREE.Group();
      blaster.position.set(0, 5.05, 0);
      const receiver = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.34, 0.28), emeraldMat);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.72, 10), pillarMat);
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(0.72, 0.05, 0);
      const muzzleGlow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 10), coralMat);
      muzzleGlow.position.set(1.12, 0.05, 0);
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.42, 0.24), coralMat);
      grip.position.set(-0.22, -0.32, 0);
      grip.rotation.z = 0.22;
      const cell = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.32), coralMat);
      cell.position.set(0.1, 0.22, 0);
      blaster.add(receiver, barrel, muzzleGlow, grip, cell);
      g.add(blaster);
    }

    // Vibrant energy ring
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.78, 0.16, 14, 48),
      new THREE.MeshStandardMaterial({
        color: manifest.accentHex,
        emissive: manifest.accentHex,
        emissiveIntensity: 0.72,
        roughness: 0.16,
        metalness: 0.45,
      })
    );
    ring.position.y = 2.35;
    g.add(ring);
    this.portalRings[id] = ring;

    // Translucent vortex readable against bright daylight sky
    const inner = new THREE.Mesh(
      new THREE.CircleGeometry(1.62, 36),
      new THREE.MeshBasicMaterial({
        color: manifest.accentHex,
        transparent: true,
        opacity: 0.38,
        side: THREE.DoubleSide,
      })
    );
    inner.position.y = 2.35;
    g.add(inner);
    this.portalInners[id] = inner;

    // Beacon gem
    const beacon = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.32, 0),
      new THREE.MeshStandardMaterial({ color: manifest.accentHex, emissive: manifest.accentHex, emissiveIntensity: 0.85 })
    );
    beacon.position.set(0, 4.65, 0);
    g.add(beacon);
    this.portalBeacons[id] = beacon;

    // Floating crisp daylight signage sprite
    const sign = createLabelSprite(
      manifest.title.toUpperCase(),
      `${manifest.genre.toUpperCase()} • ${manifest.difficulty.toUpperCase()}`,
      manifest.accent
    );
    sign.position.set(0, 5.85, 0);
    g.add(sign);

    this.scene.add(g);

    // Connecting glowing energy bridge from Core toward portal
    const dir = pos.clone().setY(0).normalize();
    const len = pos.length() - 4.7;
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: manifest.accentHex,
      emissiveIntensity: 0.25,
      roughness: 0.25,
      metalness: 0.32,
    });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.06, len), bridgeMat);
    bridge.position.copy(dir.clone().multiplyScalar(2.85 + len * 0.5));
    bridge.position.y = 0.035;
    bridge.rotation.y = Math.atan2(dir.x, dir.z);
    this.scene.add(bridge);
    this.bridgeGlowMats[id] = bridgeMat;

    this.interactZones.push({
      position: pos.clone(),
      radius: 3.5,
      getTarget: () => {
        const rec = this.getProfile().trialRecords[id];
        const state: PortalState = rec.completed ? 'completed' : rec.attempts > 0 ? 'inProgress' : 'available';
        const bestLabel = rec.completed
          ? `Best: ${rec.bestScore} pts • ${rec.bestMedal.toUpperCase()}`
          : manifest.shortDescription;
        return {
          kind: 'portal',
          trialId: id,
          title: manifest.title,
          subtitle: bestLabel,
          actionLabel: rec.completed ? 'Replay Trial' : 'Enter Trial',
          state,
        };
      },
    });
  }

  private buildStation(
    pos: THREE.Vector3,
    colorHex: number,
    title: string,
    subtitle: string,
    getTarget: () => HubInteractTarget
  ): void {
    const g = new THREE.Group();
    g.position.copy(pos);
    g.lookAt(0, 0, 0);

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.6, 0.26, 8),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.32, metalness: 0.22 })
    );
    base.position.y = 0.13;
    base.receiveShadow = true;
    g.add(base);

    const screen = new THREE.Mesh(
      new THREE.BoxGeometry(1.45, 1.75, 0.18),
      new THREE.MeshStandardMaterial({
        color: 0xe0f2fe,
        emissive: colorHex,
        emissiveIntensity: 0.28,
        roughness: 0.18,
        metalness: 0.35,
      })
    );
    screen.position.set(0, 1.25, 0);
    screen.castShadow = true;
    g.add(screen);

    const top = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.85 })
    );
    top.position.set(0, 2.55, 0);
    g.add(top);

    const sign = createLabelSprite(title, subtitle, `#${colorHex.toString(16).padStart(6, '0')}`);
    sign.position.set(0, 3.65, 0);
    sign.scale.set(3.5, 1.09, 1);
    g.add(sign);

    this.scene.add(g);
    this.interactZones.push({ position: pos.clone(), radius: 2.95, getTarget });
  }

  private bindInput(canvas: HTMLCanvasElement): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (!this.active || this.inputBlocked) return;
    if (document.activeElement instanceof HTMLInputElement || document.activeElement instanceof HTMLTextAreaElement) return;
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      this.jumpBufferTimer = 0.14;
    }
    this.keys.add(e.code);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (!this.active || this.inputBlocked) return;
    this.dragging = true;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging || !this.active || this.inputBlocked) return;
    const sens = this.getProfile().settings.cameraSensitivity;
    const invert = this.getProfile().settings.invertY ? -1 : 1;
    const dx = e.clientX - this.lastPointerX;
    const dy = e.clientY - this.lastPointerY;
    this.lastPointerX = e.clientX;
    this.lastPointerY = e.clientY;
    this.yaw -= dx * 0.0055 * sens;
    this.pitch = THREE.MathUtils.clamp(this.pitch + dy * 0.004 * sens * invert, 0.08, 0.85);
  };

  private onPointerUp = (): void => {
    this.dragging = false;
  };

  public setActive(active: boolean, inputBlocked = false): void {
    this.active = active;
    this.inputBlocked = inputBlocked;
    if (!active || inputBlocked) {
      this.keys.clear();
      this.dragging = false;
      this.touchMove = { x: 0, y: 0 };
    }
  }

  public setTouchMove(x: number, y: number): void {
    this.touchMove.x = x;
    this.touchMove.y = y;
  }

  public triggerJump(): void {
    this.jumpBufferTimer = 0.14;
  }

  public resetToSpawn(): void {
    this.playerPos.set(0, 0, 16.5);
    this.playerVelY = 0;
    this.grounded = true;
    this.yaw = 0;
    this.pitch = 0.24;
    this.avatar.root.position.copy(this.playerPos);
    this.avatar.root.rotation.y = Math.PI;
    this.syncVisualsFromProfile();
  }

  public triggerRestorationPulse(): void {
    this.restorationBoost = 1.0;
    this.syncVisualsFromProfile();
  }

  public syncVisualsFromProfile(): void {
    const prof = this.getProfile();
    this.avatar.applyCosmetics(prof.cosmetics);

    let fragCount = 0;
    this.coreTrialIds.forEach((id) => {
      const done = prof.fragments[id];
      if (done) fragCount += 1;
      const manifest = TRIAL_MANIFESTS[id];

      const sockMat = this.socketMeshes[id].material as THREE.MeshStandardMaterial;
      sockMat.color.setHex(done ? manifest.accentHex : 0x94a3b8);
      sockMat.emissiveIntensity = done ? 1.2 : 0.08;

      const beamMat = this.socketBeams[id].material as THREE.MeshBasicMaterial;
      beamMat.opacity = done ? 0.62 : 0.0;
    });

    this.allPortalIds.forEach((id) => {
      const done = prof.fragments[id] || prof.trialRecords[id]?.completed;
      const manifest = TRIAL_MANIFESTS[id];

      const innerMat = this.portalInners[id].material as THREE.MeshBasicMaterial;
      innerMat.opacity = done ? 0.56 : 0.36;

      const bridgeMat = this.bridgeGlowMats[id];
      bridgeMat.emissiveIntensity = done ? 0.78 : 0.25;

      const beaconMat = this.portalBeacons[id].material as THREE.MeshStandardMaterial;
      beaconMat.color.setHex(done ? 0xf59e0b : manifest.accentHex);
      beaconMat.emissive.setHex(done ? 0xd97706 : manifest.accentHex);
    });

    // Physical world transformation: Cube Fragment raises golden crystalline spires!
    this.spireGroup.visible = prof.fragments.cubestack || prof.nexusRestored;

    // Outer pylons brighten as fragments return
    this.pylonCaps.forEach((m) => {
      m.emissiveIntensity = prof.nexusRestored ? 1.2 : 0.45 + fragCount * 0.22;
    });

    const coreMat = this.coreMesh.material as THREE.MeshStandardMaterial;
    if (prof.nexusRestored) {
      coreMat.color.setHex(0xfbbf24);
      coreMat.emissive.setHex(0xd97706);
      coreMat.emissiveIntensity = 1.2;
      this.coreLight.color.setHex(0xfbbf24);
      this.coreLight.intensity = 4.2;
    } else {
      coreMat.color.setHex(fragCount >= 2 ? 0x06b6d4 : 0x0ea5e9);
      coreMat.emissive.setHex(0x0284c7);
      coreMat.emissiveIntensity = 0.55 + fragCount * 0.28;
      this.coreLight.color.setHex(0x22d3ee);
      this.coreLight.intensity = 2.4 + fragCount * 0.6;
    }
  }

  public getInteractTarget(): HubInteractTarget | null {
    return this.currentTarget;
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public update(dt: number, isTitleOrbit = false): void {
    this.time += dt;
    const reduced = this.getProfile().settings.reducedMotion;
    const animScale = reduced ? 0.3 : 1.0;

    if (this.restorationBoost > 0) {
      this.restorationBoost = Math.max(0, this.restorationBoost - dt * 0.35);
    }
    this.coreMesh.rotation.y += dt * (0.65 + this.restorationBoost * 3.0) * animScale;
    this.coreMesh.position.y = 2.85 + Math.sin(this.time * 1.8) * 0.16 * animScale;
    this.coreRings.forEach((ring, idx) => {
      ring.rotation.z += dt * (idx === 0 ? 0.55 : idx === 1 ? -0.42 : 0.25) * (1 + this.restorationBoost * 2) * animScale;
      ring.rotation.y += dt * (idx === 0 ? 0.25 : -0.3) * animScale;
    });

    this.allPortalIds.forEach((id, i) => {
      this.portalRings[id].rotation.z += dt * (0.35 + i * 0.06) * animScale;
      this.portalBeacons[id].rotation.y += dt * 1.4 * animScale;
      this.portalBeacons[id].position.y = 4.65 + Math.sin(this.time * 2.2 + i) * 0.12 * animScale;
    });
    this.coreTrialIds.forEach((id) => {
      this.socketMeshes[id].rotation.y += dt * 1.1 * animScale;
    });
    this.portalExtraRings.forEach((r) => { r.rotation.z -= dt * 0.5 * animScale; });

    this.futureRings.forEach((r, i) => {
      r.rotation.z += dt * 0.12 * (i % 2 === 0 ? 1 : -1) * animScale;
    });

    this.floatingShards.forEach((s) => {
      s.mesh.rotation.y += dt * s.speed * animScale;
      s.mesh.position.y = s.baseY + Math.sin(this.time * s.speed + s.phase) * 0.35 * animScale;
    });

    // Gentle ocean wave glint drift + marina boats & yacht bobbing
    this.oceanTex.offset.x += dt * 0.025 * animScale;
    this.oceanTex.offset.y += dt * 0.015 * animScale;
    this.marinaBoats.forEach((b) => {
      b.group.position.y = b.baseY + Math.sin(this.time * 1.5 + b.phase) * 0.16 * animScale;
      b.group.rotation.z = Math.sin(this.time * 1.15 + b.phase) * 0.045 * animScale;
    });

    // Animated fountain droplets arcing into the twin reflection pools
    this.fountainDrops.forEach((d) => {
      const cycle = ((this.time * 1.35 * (reduced ? 0.35 : 1) + d.phase) % 1);
      d.mesh.position.x = d.baseX + d.dirX * cycle * 0.92;
      d.mesh.position.y = 0.28 + Math.sin(cycle * Math.PI) * 1.25;
      d.mesh.position.z = d.baseZ;
      const sc = 0.55 + Math.sin(cycle * Math.PI) * 0.65;
      d.mesh.scale.setScalar(sc);
    });

    // Gentle breeze sway on palm tree crowns
    this.palmCrowns.forEach((p) => {
      p.group.rotation.z = Math.sin(this.time * 1.3 + p.phase) * 0.055 * animScale;
      p.group.rotation.x = Math.cos(this.time * 1.05 + p.phase) * 0.035 * animScale;
    });

    this.cloudRingGroup.rotation.y += dt * 0.014 * animScale;
    this.cloudClusters.forEach((c) => {
      c.group.position.y = c.baseY + Math.sin(this.time * 0.42 + c.phase) * 0.25 * animScale;
    });
    this.guideStripMat.emissiveIntensity = 0.52 + Math.sin(this.time * 2.4) * 0.2 * animScale;
    this.starField.rotation.y += dt * 0.006 * animScale;
    this.dustField.rotation.y -= dt * 0.022 * animScale;

    if (isTitleOrbit) {
      // Majestic gentle sweep framing the Grand Arrival Promenade, twin pools, Core, and Drift City arch
      const a = Math.sin(this.time * 0.22 * animScale) * 0.36;
      this.camera.position.set(Math.sin(a) * 24.5, 9.6, Math.cos(a) * 24.5);
      this.camera.lookAt(0, 2.2, -3.5);
      this.avatar.animate(dt, 0, true);
      return;
    }

    let moveForward = this.touchMove.y;
    let moveRight = this.touchMove.x;
    if (!this.inputBlocked) {
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) moveForward += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) moveForward -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) moveRight += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) moveRight -= 1;
    }

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const desired = new THREE.Vector3()
      .addScaledVector(forward, moveForward)
      .addScaledVector(right, moveRight);

    const speed = 7.4;
    let speedRatio = 0;
    if (desired.lengthSq() > 0.001) {
      desired.normalize();
      this.playerPos.addScaledVector(desired, speed * dt);
      speedRatio = 1;
      const targetRot = Math.atan2(desired.x, desired.z);
      let diff = targetRot - this.avatar.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      this.avatar.root.rotation.y += diff * Math.min(1, dt * 12);

      if (this.grounded) {
        this.stepTimer += dt;
        if (this.stepTimer > 0.34) {
          this.stepTimer = 0;
          this.audio.playStep();
        }
      }
    }

    const radialDist = Math.hypot(this.playerPos.x, this.playerPos.z);
    if (radialDist < 3.4) {
      const push = 3.4 / Math.max(0.01, radialDist);
      this.playerPos.x *= push;
      this.playerPos.z *= push;
    }
    if (radialDist > this.hubRadius - 0.9) {
      const clampScale = (this.hubRadius - 0.9) / radialDist;
      this.playerPos.x *= clampScale;
      this.playerPos.z *= clampScale;
    }

    if (this.grounded) this.coyoteTimer = 0.12;
    else this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.playerVelY = 7.6;
      this.grounded = false;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.audio.playJump();
    }

    const wasGrounded = this.grounded;
    this.playerVelY -= 21 * dt;
    this.playerPos.y += this.playerVelY * dt;
    if (this.playerPos.y <= 0) {
      this.playerPos.y = 0;
      this.playerVelY = 0;
      this.grounded = true;
      if (!wasGrounded) this.audio.playLand();
    }

    this.avatar.root.position.copy(this.playerPos);
    this.avatar.setShadowOffset(this.playerPos.y);
    this.avatar.animate(dt, speedRatio, this.grounded);

    const camDist = 8.8;
    const camHeight = 2.4 + Math.sin(this.pitch) * camDist;
    const camHoriz = Math.cos(this.pitch) * camDist;
    const idealCam = new THREE.Vector3(
      this.playerPos.x + Math.sin(this.yaw) * camHoriz,
      this.playerPos.y + camHeight,
      this.playerPos.z + Math.cos(this.yaw) * camHoriz
    );
    this.camera.position.lerp(idealCam, Math.min(1, dt * 10));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.55, this.playerPos.z);

    let best: InteractZone | null = null;
    let bestDist = Infinity;
    for (const zone of this.interactZones) {
      const dist = Math.hypot(this.playerPos.x - zone.position.x, this.playerPos.z - zone.position.z);
      if (dist <= zone.radius && dist < bestDist) {
        best = zone;
        bestDist = dist;
      }
    }
    this.currentTarget = best ? best.getTarget() : null;
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.oceanTex.dispose();
  }
}
