import * as THREE from 'three';
import { ExplorerAvatar } from '../hub/nexusHub';
import { createBoardwalkTexture, createSandTexture, createSkyscraperTexture } from '../services/textures';
import type { GameContext, GameModule, Medal, ModuleDiagnostics, TrialResult } from '../types';

const BOARDWALK_SIZE = 70;
const HALF_BOARD = BOARDWALK_SIZE / 2;
const PLAY_LIMIT = HALF_BOARD - 2.2; // Keep player & zombies inside railings

const PLAYER_RADIUS = 0.55;
const PLAYER_SPEED = 11.4;
const PLAYER_ACCEL = 42;
const DASH_SPEED = 29;
const DASH_DURATION = 0.17;
const DASH_COOLDOWN = 1.35;
const TURN_SPEED = 3.1;

const FIRE_COOLDOWN = 0.155;
const OVERDRIVE_DURATION = 5.0;
const OVERDRIVE_RADIUS = 0.8;
const BOLT_SPEED = 48;
const BOLT_RADIUS = 0.28;
const BOLT_LIFETIME = 1.5;

const MAX_SHIELD = 100;
const INVULN_DURATION = 0.78;
const MED_ORB_HEAL = 20;
const MED_ORB_RADIUS = 0.75;
const PAD_RESPAWN_TIME = 18;

const COMBO_WINDOW = 3.2;
const TOTAL_ZOMBIES = 27; // 6 + 9 + 12

type ZombieKind = 'walker' | 'runner' | 'brute';

interface ObstacleBox {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
}

interface PlasmaBolt {
  mesh: THREE.Group;
  x: number;
  y: number;
  z: number;
  vx: number;
  vz: number;
  life: number;
  active: boolean;
}

interface ZombieEntity {
  id: number;
  kind: ZombieKind;
  root: THREE.Group;
  bodyPivot: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  accentMat: THREE.MeshStandardMaterial;
  hpBarGroup: THREE.Group;
  hpFillMesh: THREE.Mesh;
  baseEmissive: number;
  x: number;
  z: number;
  vx: number;
  vz: number;
  yaw: number;
  radius: number;
  speed: number;
  hp: number;
  maxHp: number;
  damage: number;
  points: number;
  walkPhase: number;
  hitFlash: number;
  spawnTimer: number; // > 0 while emerging from spawn ring
  alive: boolean;
}

interface MedOrb {
  mesh: THREE.Group;
  x: number;
  z: number;
  bobPhase: number;
  life: number;
  padIndex: number; // -1 if zombie drop
  active: boolean;
}

interface OverdrivePickup {
  mesh: THREE.Group;
  x: number;
  z: number;
  bobPhase: number;
  life: number;
  active: boolean;
}

interface HealthPad {
  x: number;
  z: number;
  ringMesh: THREE.Mesh;
  respawnTimer: number;
}

interface CubeParticle {
  mesh: THREE.Mesh;
  mat: THREE.MeshStandardMaterial;
  vx: number;
  vy: number;
  vz: number;
  rx: number;
  ry: number;
  life: number;
  maxLife: number;
  scale: number;
  active: boolean;
}

interface PalmTree {
  crown: THREE.Group;
  phase: number;
}

interface SpawnWaveEntry {
  kind: ZombieKind;
  delay: number;
}

const WAVE_DEFS: ZombieKind[][] = [
  ['walker', 'walker', 'walker', 'walker', 'walker', 'walker'], // 6
  ['walker', 'runner', 'walker', 'brute', 'runner', 'walker', 'runner', 'walker', 'brute'], // 9
  ['walker', 'runner', 'brute', 'runner', 'walker', 'runner', 'brute', 'runner', 'walker', 'runner', 'walker', 'brute'], // 12
];

function createWoodPlankTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#c89b6e';
  ctx.fillRect(0, 0, size, size);

  const plankCount = 10;
  const plankH = size / plankCount;
  for (let i = 0; i < plankCount; i++) {
    const y = i * plankH;
    const tone = (i % 3 === 0 ? -10 : i % 3 === 1 ? 8 : 0);
    ctx.fillStyle = `rgb(${200 + tone}, ${152 + tone}, ${106 + tone})`;
    ctx.fillRect(0, y + 2, size, plankH - 3);

    // Subtle wood grain lines
    ctx.strokeStyle = 'rgba(110, 68, 34, 0.16)';
    ctx.lineWidth = 1.4;
    for (let g = 0; g < 6; g++) {
      const gy = y + 6 + g * ((plankH - 12) / 5);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(size * 0.35, gy + (g % 2 === 0 ? 2 : -2), size * 0.7, gy - (g % 2 === 0 ? 1.5 : -1.5), size, gy);
      ctx.stroke();
    }

    // Plank seam
    ctx.fillStyle = 'rgba(66, 38, 18, 0.42)';
    ctx.fillRect(0, y, size, 2.5);

    // Cross joint & tiny nails
    const jointX = ((i * 173 + 90) % (size - 80)) + 40;
    ctx.fillRect(jointX, y, 2, plankH);
    ctx.fillStyle = 'rgba(60, 38, 22, 0.55)';
    [jointX - 10, jointX + 12].forEach((nx) => {
      ctx.beginPath();
      ctx.arc(nx, y + plankH * 0.28, 2.2, 0, Math.PI * 2);
      ctx.arc(nx, y + plankH * 0.72, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(9, 9);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSunsetOceanTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#06b6d4');
  grad.addColorStop(0.5, '#0d9488');
  grad.addColorStop(1, '#0891b2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 64; i++) {
    const x = (i * 59) % size;
    const y = (i * 83) % size;
    const rx = 18 + (i % 5) * 9;
    const ry = 4 + (i % 3) * 2.5;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 214, 170, 0.26)' : 'rgba(103, 232, 249, 0.2)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(255, 238, 210, 0.36)';
  for (let i = 0; i < 36; i++) {
    const x = (i * 67 + 19) % size;
    const y = (i * 37 + 11) % size;
    ctx.beginPath();
    ctx.ellipse(x, y, 8 + (i % 4) * 5, 1.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 22);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarqueeSignTexture(text: string, accent: string): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#1e1b4b';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 108);

  ctx.font = 'bold 54px "Segoe UI", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.shadowColor = accent;
  ctx.shadowBlur = 18;
  ctx.fillStyle = '#fff7ed';
  ctx.fillText(text, 256, 66);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSunsetSkyTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#4c1d95');
  grad.addColorStop(0.26, '#9d4edd');
  grad.addColorStop(0.46, '#f472b6');
  grad.addColorStop(0.62, '#ff9f68');
  grad.addColorStop(0.76, '#ffcca8');
  grad.addColorStop(1.0, '#ffedd5');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class ZombieOutbreakModule implements GameModule {
  public readonly id = 'zombies' as const;

  private ctx!: GameContext;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;

  private mounted = false;
  private paused = false;
  private disposed = false;
  private finished = false;
  private result: TrialResult | null = null;
  private attemptCounter = 0;

  // Environment refs
  private oceanTex: THREE.CanvasTexture | null = null;
  private palms: PalmTree[] = [];
  private obstacles: ObstacleBox[] = [];
  private healthPads: HealthPad[] = [];
  private worldTime = 0;

  // Player state
  private avatar!: ExplorerAvatar;
  private blasterGroup!: THREE.Group;
  private muzzleFlash!: THREE.Mesh;
  private muzzleLight!: THREE.PointLight;
  private aimReticle!: THREE.Mesh;
  private shieldRing!: THREE.Mesh;
  private playerX = 0;
  private playerZ = 6;
  private playerVx = 0;
  private playerVz = 0;
  private playerYaw = Math.PI; // Face toward storefronts/center (-Z) initially
  private playerShield = MAX_SHIELD;
  private invulnTimer = 0;
  private dashTimer = 0;
  private dashCooldown = 0;
  private dashDirX = 0;
  private dashDirZ = -1;
  private fireCooldown = 0;
  private overdriveTimer = 0;
  private overdriveSpawnTimer = 11;
  private muzzleTimer = 0;
  private blasterRecoil = 0;
  private cameraShake = 0;

  // Entities & pools
  private bolts: PlasmaBolt[] = [];
  private zombies: ZombieEntity[] = [];
  private medOrbs: MedOrb[] = [];
  private overdriveOrbs: OverdrivePickup[] = [];
  private particles: CubeParticle[] = [];
  private nextZombieId = 1;

  // Shared particle geometry
  private particleGeo = new THREE.BoxGeometry(0.24, 0.24, 0.24);
  private hpBgGeo = new THREE.PlaneGeometry(1.1, 0.16);
  private hpFillGeo = new THREE.PlaneGeometry(1.02, 0.1);
  private hpBgMat = new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.78, side: THREE.DoubleSide });

  // Wave & Scoring state
  private waveIndex = 0; // 0..2
  private waveBannerTimer = 0;
  private spawnQueue: SpawnWaveEntry[] = [];
  private spawnClock = 0;
  private kills = 0;
  private score = 0;
  private combo = 0;
  private comboTimer = 0;
  private bestCombo = 0;
  private damageHits = 0;
  private elapsedMs = 0;
  private hudTimer = 0;
  private lastWaveAnnounced = -1;

  // Input state
  private keys = new Set<string>();
  private pointerDown = false;
  private pointerActive = false;
  private pointerNdc = new THREE.Vector2(0, 0);
  private raycaster = new THREE.Raycaster();
  private aimPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -1.0);
  private aimHitPoint = new THREE.Vector3();

  // Bound event listeners
  private onKeyDown = (e: KeyboardEvent) => {
    if (this.paused || this.disposed) return;
    const code = e.code;
    if (code === 'Space' || code === 'ArrowUp' || code === 'ArrowDown' || code === 'ArrowLeft' || code === 'ArrowRight') {
      e.preventDefault();
    }
    this.keys.add(code);
    if (code === 'ShiftLeft' || code === 'ShiftRight') {
      this.tryDash();
    } else if (code === 'KeyF' || code === 'Space') {
      this.tryFire();
    } else if (code === 'KeyR' && !e.repeat) {
      this.restart();
    }
  };

  private onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  private updatePointerNdc(clientX: number, clientY: number): void {
    const rect = this.ctx.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.pointerActive = true;
  }

  private onPointerMove = (e: PointerEvent) => {
    if (this.paused || this.disposed) return;
    this.updatePointerNdc(e.clientX, e.clientY);
  };

  private onPointerDown = (e: PointerEvent) => {
    if (this.paused || this.disposed || e.button !== 0) return;
    this.updatePointerNdc(e.clientX, e.clientY);
    this.pointerDown = true;
    this.tryFire();
  };

  private onPointerUp = () => {
    this.pointerDown = false;
  };

  private onWindowBlur = () => {
    this.keys.clear();
    this.pointerDown = false;
  };

  public async create(context: GameContext): Promise<void> {
    this.ctx = context;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xff9f68);
    this.scene.fog = new THREE.Fog(0xffcca8, 36, 132);

    const w = this.ctx.canvas.clientWidth || window.innerWidth;
    const h = this.ctx.canvas.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(56, w / Math.max(1, h), 0.2, 260);
    this.camera.position.set(0, 15.5, 22);
    this.camera.lookAt(0, 1, 0);

    this.buildLightingAndSky();
    this.buildBoardwalk();
    this.buildStorefronts();
    this.buildPropsAndPads();
    this.buildPlayer();
    this.initPools();
  }

  private buildLightingAndSky(): void {
    // Sunset gradient dome
    const skyTex = createSunsetSkyTexture();
    const skyDome = new THREE.Mesh(
      new THREE.SphereGeometry(180, 24, 18),
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    this.scene.add(skyDome);

    // Glowing sunset sun disc on the ocean horizon behind the storefronts
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(22, 32),
      new THREE.MeshBasicMaterial({ color: 0xffe29a, fog: false, transparent: true, opacity: 0.92 })
    );
    sunDisc.position.set(-28, 22, -135);
    this.scene.add(sunDisc);

    const sunHalo = new THREE.Mesh(
      new THREE.CircleGeometry(38, 32),
      new THREE.MeshBasicMaterial({ color: 0xffa06b, fog: false, transparent: true, opacity: 0.28 })
    );
    sunHalo.position.set(-28, 22, -136);
    this.scene.add(sunHalo);

    // Hemisphere + Sunset Key + Turquoise Ocean Fill
    const hemi = new THREE.HemisphereLight(0xffdcb8, 0x2ec4b6, 1.1);
    this.scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xffbd78, 2.15);
    sunLight.position.set(-26, 36, -24);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 110;
    const d = 42;
    sunLight.shadow.camera.left = -d;
    sunLight.shadow.camera.right = d;
    sunLight.shadow.camera.top = d;
    sunLight.shadow.camera.bottom = -d;
    sunLight.shadow.bias = -0.0005;
    this.scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x67e8f9, 0.65);
    rimLight.position.set(28, 20, 32);
    this.scene.add(rimLight);
  }

  private buildBoardwalk(): void {
    // Surrounding turquoise ocean
    this.oceanTex = createSunsetOceanTexture();
    const ocean = new THREE.Mesh(
      new THREE.PlaneGeometry(360, 360),
      new THREE.MeshStandardMaterial({
        map: this.oceanTex,
        roughness: 0.28,
        metalness: 0.12,
      })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -1.6;
    this.scene.add(ocean);

    // Main boardwalk deck (70 × 70) with PBR wood-plank texture
    const woodTex = createBoardwalkTexture();
    woodTex.wrapS = THREE.RepeatWrapping;
    woodTex.wrapT = THREE.RepeatWrapping;
    woodTex.repeat.set(8, 8);
    woodTex.colorSpace = THREE.SRGBColorSpace;
    const deck = new THREE.Mesh(
      new THREE.BoxGeometry(BOARDWALK_SIZE, 1.0, BOARDWALK_SIZE),
      new THREE.MeshStandardMaterial({
        map: woodTex,
        roughness: 0.72,
        metalness: 0.05,
      })
    );
    deck.position.y = -0.5;
    deck.receiveShadow = true;
    this.scene.add(deck);

    // Golden wind-rippled sand apron behind the boardwalk along the beachfront
    const sandTex = createSandTexture();
    sandTex.wrapS = THREE.RepeatWrapping;
    sandTex.wrapT = THREE.RepeatWrapping;
    sandTex.repeat.set(16, 6);
    sandTex.colorSpace = THREE.SRGBColorSpace;
    const beachApron = new THREE.Mesh(
      new THREE.BoxGeometry(164, 0.9, 44),
      new THREE.MeshStandardMaterial({
        map: sandTex,
        roughness: 0.88,
        metalness: 0.02,
      })
    );
    beachApron.position.set(0, -0.78, -HALF_BOARD - 18);
    beachApron.receiveShadow = true;
    this.scene.add(beachApron);

    // Subtle sunlit pier trim border
    const curbMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.6, metalness: 0.06 });
    const railMat = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.45, metalness: 0.1 });
    const tealRailMat = new THREE.MeshStandardMaterial({ color: 0x2dd4bf, roughness: 0.4, metalness: 0.15 });
    const pilingMat = new THREE.MeshStandardMaterial({ color: 0x785032, roughness: 0.9 });

    // Wooden pilings underneath deck perimeter
    const pilingGeo = new THREE.CylinderGeometry(0.45, 0.5, 3.2, 8);
    for (let i = -30; i <= 30; i += 10) {
      const coords: [number, number][] = [
        [i, HALF_BOARD + 0.2],
        [HALF_BOARD + 0.2, i],
        [-HALF_BOARD - 0.2, i],
      ];
      coords.forEach(([px, pz]) => {
        const p = new THREE.Mesh(pilingGeo, pilingMat);
        p.position.set(px, -2.0, pz);
        this.scene.add(p);
      });
    }

    // Perimeter low boardwalk curbs & coastal railings (East, West, South; North has storefronts)
    const sides: Array<{ x: number; z: number; sx: number; sz: number; railH?: boolean }> = [
      { x: 0, z: HALF_BOARD - 0.45, sx: BOARDWALK_SIZE, sz: 0.9, railH: true },
      { x: -HALF_BOARD + 0.45, z: 0, sx: 0.9, sz: BOARDWALK_SIZE, railH: true },
      { x: HALF_BOARD - 0.45, z: 0, sx: 0.9, sz: BOARDWALK_SIZE, railH: true },
      { x: 0, z: -HALF_BOARD + 0.45, sx: BOARDWALK_SIZE, sz: 0.9, railH: false },
    ];
    sides.forEach((s) => {
      const curb = new THREE.Mesh(new THREE.BoxGeometry(s.sx, 0.36, s.sz), curbMat);
      curb.position.set(s.x, 0.18, s.z);
      curb.receiveShadow = true;
      this.scene.add(curb);

      if (s.railH) {
        const topRail = new THREE.Mesh(
          new THREE.BoxGeometry(s.sx > s.sz ? s.sx : 0.22, 0.14, s.sz > s.sx ? s.sz : 0.22),
          tealRailMat
        );
        topRail.position.set(s.x, 1.05, s.z);
        this.scene.add(topRail);

        const midRail = new THREE.Mesh(
          new THREE.BoxGeometry(s.sx > s.sz ? s.sx : 0.14, 0.1, s.sz > s.sx ? s.sz : 0.14),
          railMat
        );
        midRail.position.set(s.x, 0.65, s.z);
        this.scene.add(midRail);
      }
    });

    // Subtle painted plaza circle in the center of the boardwalk
    const centerRing = new THREE.Mesh(
      new THREE.RingGeometry(6.8, 7.5, 48),
      new THREE.MeshBasicMaterial({ color: 0x2dd4bf, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
    );
    centerRing.rotation.x = -Math.PI / 2;
    centerRing.position.y = 0.025;
    this.scene.add(centerRing);

    const innerStar = new THREE.Mesh(
      new THREE.RingGeometry(2.6, 3.0, 6),
      new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.38, side: THREE.DoubleSide })
    );
    innerStar.rotation.x = -Math.PI / 2;
    innerStar.position.y = 0.028;
    this.scene.add(innerStar);
  }

  private buildStorefronts(): void {
    const shops = [
      { x: -25, w: 12.0, h: 16.5, hex: '#fda4af', color: 0xfda4af, neon: 0x22d3ee, awning: 0xfff1f2, label: 'SURF CLUB' },
      { x: -12.5, w: 11.4, h: 20.5, hex: '#a7f3d0', color: 0xa7f3d0, neon: 0xf472b6, awning: 0xecfdf5, label: 'GELATO BAY' },
      { x: 0, w: 12.8, h: 24.5, hex: '#fde68a', color: 0xfde68a, neon: 0x2dd4bf, awning: 0xfffbeb, label: 'SUNSET PIER' },
      { x: 12.5, w: 11.4, h: 19.5, hex: '#a5f3fc', color: 0xa5f3fc, neon: 0xfbbf24, awning: 0xecfeff, label: 'ARCADE 88' },
      { x: 25, w: 12.0, h: 17.2, hex: '#ddd6fe', color: 0xddd6fe, neon: 0xfb7185, awning: 0xf5f3ff, label: 'PALM DINER' },
    ];

    const windowMat = new THREE.MeshStandardMaterial({
      color: 0xffedd5,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.35,
    });
    const trimWhite = new THREE.MeshStandardMaterial({ color: 0xfffdf7, roughness: 0.45 });

    shops.forEach((shop) => {
      const g = new THREE.Group();
      g.position.set(shop.x, 0, -HALF_BOARD - 4.4);

      const facadeTex = createSkyscraperTexture(shop.hex, '#ffedd5');
      facadeTex.colorSpace = THREE.SRGBColorSpace;
      const wallMat = new THREE.MeshStandardMaterial({
        map: facadeTex,
        roughness: 0.36,
        metalness: 0.22,
      });
      const solidTrimMat = new THREE.MeshStandardMaterial({ color: shop.color, roughness: 0.5 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(shop.w, shop.h, 8.2), wallMat);
      body.position.y = shop.h / 2;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      // Art-Deco stepped crown parapet
      const step1 = new THREE.Mesh(new THREE.BoxGeometry(shop.w * 0.72, 2.2, 8.5), trimWhite);
      step1.position.y = shop.h + 1.1;
      g.add(step1);

      const step2 = new THREE.Mesh(new THREE.BoxGeometry(shop.w * 0.44, 1.8, 8.7), solidTrimMat);
      step2.position.y = shop.h + 3.0;
      g.add(step2);

      // Glowing neon roofline & mid-tier accent strips
      const neonMat = new THREE.MeshBasicMaterial({ color: shop.neon });
      const neonStrip = new THREE.Mesh(new THREE.BoxGeometry(shop.w * 0.94, 0.32, 0.36), neonMat);
      neonStrip.position.set(0, shop.h - 0.6, 4.18);
      g.add(neonStrip);

      const midNeon = new THREE.Mesh(new THREE.BoxGeometry(shop.w * 0.96, 0.18, 0.28), neonMat);
      midNeon.position.set(0, 8.2, 4.16);
      g.add(midNeon);

      // Glowing neon-trimmed striped pastel awning
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(shop.w * 0.9, 0.3, 2.6),
        new THREE.MeshStandardMaterial({ color: shop.awning, roughness: 0.48 })
      );
      awning.position.set(0, 4.1, 5.1);
      awning.rotation.x = 0.28;
      g.add(awning);

      const awningNeon = new THREE.Mesh(new THREE.BoxGeometry(shop.w * 0.92, 0.14, 0.16), neonMat);
      awningNeon.position.set(0, 3.74, 6.32);
      g.add(awningNeon);

      // Warm glowing shop windows
      [-shop.w * 0.27, shop.w * 0.27].forEach((wx) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.8, 0.22), windowMat);
        win.position.set(wx, 2.0, 4.14);
        g.add(win);
      });
      const door = new THREE.Mesh(
        new THREE.BoxGeometry(2.2, 3.2, 0.24),
        new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.32 })
      );
      door.position.set(0, 1.6, 4.14);
      g.add(door);

      // Crisp marquee sign
      const signTex = createMarqueeSignTexture(shop.label, `#${shop.neon.toString(16).padStart(6, '0')}`);
      const sign = new THREE.Mesh(
        new THREE.PlaneGeometry(shop.w * 0.7, 1.55),
        new THREE.MeshBasicMaterial({ map: signTex })
      );
      sign.position.set(0, 6.45, 4.2);
      g.add(sign);

      this.scene.add(g);
    });
  }

  private buildPalmTree(x: number, z: number, height: number, scale = 1): void {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);

    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x8b5e3c, roughness: 0.88 });
    const frondMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.62, side: THREE.DoubleSide });

    const segs = 5;
    let curY = 0;
    let leanX = (x > 0 ? -0.18 : 0.18);
    for (let i = 0; i < segs; i++) {
      const segH = height / segs;
      const seg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26 - i * 0.03, 0.34 - i * 0.03, segH + 0.12, 7),
        trunkMat
      );
      seg.position.set(leanX * i, curY + segH / 2, (i * 0.08));
      seg.rotation.z = leanX * 0.35;
      seg.castShadow = true;
      g.add(seg);
      curY += segH;
    }

    const crown = new THREE.Group();
    crown.position.set(leanX * (segs - 1), curY + 0.1, (segs - 1) * 0.08);
    for (let f = 0; f < 7; f++) {
      const angle = (f / 7) * Math.PI * 2;
      const frondPivot = new THREE.Group();
      frondPivot.rotation.y = angle;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.08, 3.1), frondMat);
      blade.position.set(0, 0.12, 1.5);
      blade.rotation.x = 0.28 + (f % 2) * 0.14;
      blade.castShadow = true;
      frondPivot.add(blade);
      crown.add(frondPivot);
    }
    g.add(crown);
    this.palms.push({ crown, phase: Math.random() * Math.PI * 2 });
    this.scene.add(g);
  }

  private buildStreetlamp(x: number, z: number): void {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.4, metalness: 0.45 });
    const globeMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xffb347,
      emissiveIntensity: 1.55,
      roughness: 0.15,
    });

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.38, 0.6, 8), poleMat);
    base.position.y = 0.3;
    g.add(base);

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 5.2, 8), poleMat);
    pole.position.y = 3.1;
    pole.castShadow = true;
    g.add(pole);

    const globe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 10), globeMat);
    globe.position.y = 5.9;
    g.add(globe);

    this.scene.add(g);
  }

  private addBarricade(x: number, z: number, sx: number, sz: number, height = 1.25): void {
    const woodMat = new THREE.MeshStandardMaterial({ color: 0xb47b4a, roughness: 0.78 });
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.5 });
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x784f2a, roughness: 0.85 });

    const g = new THREE.Group();
    g.position.set(x, 0, z);

    const box = new THREE.Mesh(new THREE.BoxGeometry(sx, height, sz), woodMat);
    box.position.y = height / 2;
    box.castShadow = true;
    box.receiveShadow = true;
    g.add(box);

    const cap = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.16, 0.2, sz + 0.16), stripeMat);
    cap.position.y = height - 0.18;
    g.add(cap);

    const plinth = new THREE.Mesh(new THREE.BoxGeometry(sx + 0.14, 0.24, sz + 0.14), baseMat);
    plinth.position.y = 0.12;
    g.add(plinth);

    this.scene.add(g);
    this.obstacles.push({
      minX: x - sx / 2,
      maxX: x + sx / 2,
      minZ: z - sz / 2,
      maxZ: z + sz / 2,
      height,
    });
  }

  private buildPatrolCone(x: number, z: number): void {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    const base = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.08, 0.62),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
    );
    base.position.y = 0.04;
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.72, 10),
      new THREE.MeshStandardMaterial({
        color: 0xfb923c,
        emissive: 0xf97316,
        emissiveIntensity: 0.38,
        roughness: 0.4,
      })
    );
    cone.position.y = 0.42;
    cone.castShadow = true;
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.16, 0.14, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef3c7 })
    );
    collar.position.y = 0.46;
    g.add(base, cone, collar);
    this.scene.add(g);
  }

  private buildFestoonString(x1: number, z1: number, x2: number, z2: number, postHeight = 7.4): void {
    const postMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.5 });
    const cableMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
    const warmColors = [0xfef08a, 0xffb347, 0x67e8f9, 0xfda4af];

    [[x1, z1], [x2, z2]].forEach(([px, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, postHeight, 8), postMat);
      post.position.set(px, postHeight / 2, pz);
      post.castShadow = true;
      this.scene.add(post);
    });

    const pStart = new THREE.Vector3(x1, postHeight - 0.15, z1);
    const pMid = new THREE.Vector3((x1 + x2) / 2, postHeight - 1.55, (z1 + z2) / 2);
    const pEnd = new THREE.Vector3(x2, postHeight - 0.15, z2);
    const curve = new THREE.QuadraticBezierCurve3(pStart, pMid, pEnd);

    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, 0.035, 6, false), cableMat);
    this.scene.add(tube);

    const bulbGeo = new THREE.SphereGeometry(0.16, 8, 8);
    const bulbCount = 11;
    for (let i = 1; i < bulbCount; i++) {
      const pt = curve.getPoint(i / bulbCount);
      const col = warmColors[i % warmColors.length];
      const bulb = new THREE.Mesh(bulbGeo, new THREE.MeshBasicMaterial({ color: col }));
      bulb.position.set(pt.x, pt.y - 0.16, pt.z);
      this.scene.add(bulb);
    }
  }

  private buildPropsAndPads(): void {
    // Swaying coastal palm trees framing the boardwalk
    const palmSpots: [number, number, number, number][] = [
      [-31, -29, 9.5, 1.05],
      [31, -29, 9.2, 1.0],
      [-31, -8, 8.8, 0.96],
      [31, -8, 8.6, 0.95],
      [-31, 14, 8.8, 1.0],
      [31, 14, 8.8, 0.98],
      [-28, 30, 8.4, 0.92],
      [28, 30, 8.4, 0.92],
    ];
    palmSpots.forEach(([x, z, h, s]) => this.buildPalmTree(x, z, h, s));

    // Warm boardwalk streetlamps
    const lampSpots: [number, number][] = [
      [-29, -20], [29, -20],
      [-29, 4], [29, 4],
      [-29, 24], [29, 24],
    ];
    lampSpots.forEach(([x, z]) => this.buildStreetlamp(x, z));

    // Wooden pier barricades creating tactical cover while keeping wide lanes open
    this.addBarricade(-13, -11, 4.6, 1.25);
    this.addBarricade(13, -11, 4.6, 1.25);
    this.addBarricade(-16, 8, 1.3, 4.8);
    this.addBarricade(16, 8, 1.3, 4.8);
    this.addBarricade(0, 18, 5.2, 1.25);

    // Glowing coastal patrol barricade cones framing the cover lanes
    const coneSpots: [number, number][] = [
      [-16.2, -11], [-9.8, -11],
      [9.8, -11], [16.2, -11],
      [-16, 4.7], [-16, 11.3],
      [16, 4.7], [16, 11.3],
      [-3.5, 18], [3.5, 18],
    ];
    coneSpots.forEach(([cx, cz]) => this.buildPatrolCone(cx, cz));

    // Overhead string-light festoon spans across the sunset boardwalk
    this.buildFestoonString(-29, -26, 29, -26, 8.2);
    this.buildFestoonString(-29, -2, -29, 22, 7.2);
    this.buildFestoonString(29, -2, 29, 22, 7.2);

    // 3 glowing Health-Orb Pads around the boardwalk
    const padCoords: [number, number][] = [
      [-19, -22],
      [19, -22],
      [0, -2],
    ];
    padCoords.forEach(([px, pz], idx) => {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.4, 1.55, 0.14, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.5 })
      );
      base.position.set(px, 0.07, pz);
      this.scene.add(base);

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.12, 0.09, 10, 28),
        new THREE.MeshBasicMaterial({ color: 0x34d399 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(px, 0.18, pz);
      this.scene.add(ring);

      this.healthPads.push({ x: px, z: pz, ringMesh: ring, respawnTimer: idx === 2 ? 4 : 1.5 });
    });
  }

  private buildPlayer(): void {
    this.avatar = new ExplorerAvatar('#22d3ee', 'visor');
    this.avatar.root.position.set(this.playerX, 0, this.playerZ);
    this.scene.add(this.avatar.root);

    // Sleek glowing cyan plasma blaster on the right side
    this.blasterGroup = new THREE.Group();
    this.blasterGroup.position.set(0.46, 1.05, 0.36);

    const chassisMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.32, metalness: 0.65 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.6,
      roughness: 0.15,
    });
    const whiteTrimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25, metalness: 0.3 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.62), chassisMat);
    body.castShadow = true;
    this.blasterGroup.add(body);

    const topRail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.56), whiteTrimMat);
    topRail.position.set(0, 0.12, 0.02);
    this.blasterGroup.add(topRail);

    const coil = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.42, 10), glowMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(0, 0.02, 0.34);
    this.blasterGroup.add(coil);

    const muzzleRing = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.022, 8, 16), glowMat);
    muzzleRing.position.set(0, 0.02, 0.56);
    this.blasterGroup.add(muzzleRing);

    // Muzzle flash star/sphere + brief point light
    this.muzzleFlash = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.26, 0),
      new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending })
    );
    this.muzzleFlash.position.set(0, 0.02, 0.68);
    this.muzzleFlash.visible = false;
    this.blasterGroup.add(this.muzzleFlash);

    this.muzzleLight = new THREE.PointLight(0x67e8f9, 0, 12, 2);
    this.muzzleLight.position.set(0, 0.05, 0.85);
    this.blasterGroup.add(this.muzzleLight);

    this.avatar.root.add(this.blasterGroup);

    // Invulnerability / dash shield ring around feet
    this.shieldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.055, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.0 })
    );
    this.shieldRing.rotation.x = Math.PI / 2;
    this.shieldRing.position.y = 0.25;
    this.avatar.root.add(this.shieldRing);

    // Ground aim reticle chevron
    this.aimReticle = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.48, 18),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    this.aimReticle.rotation.x = -Math.PI / 2;
    this.aimReticle.position.set(0, 0.06, 0);
    this.scene.add(this.aimReticle);
  }

  private initPools(): void {
    // Plasma bolts pool with additive projectile tracer streaks
    const coreGeo = new THREE.CapsuleGeometry(0.11, 0.82, 6, 8);
    coreGeo.rotateX(Math.PI / 2);
    const coreMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const auraGeo = new THREE.CapsuleGeometry(0.18, 0.94, 6, 8);
    auraGeo.rotateX(Math.PI / 2);
    const auraMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const tracerGeo = new THREE.PlaneGeometry(0.16, 2.35);
    tracerGeo.rotateX(-Math.PI / 2);
    const tracerMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    for (let i = 0; i < 42; i++) {
      const g = new THREE.Group();
      const tracer = new THREE.Mesh(tracerGeo, tracerMat);
      tracer.position.z = -1.25;
      g.add(new THREE.Mesh(coreGeo, coreMat));
      g.add(new THREE.Mesh(auraGeo, auraMat));
      g.add(tracer);
      g.visible = false;
      this.scene.add(g);
      this.bolts.push({ mesh: g, x: 0, y: 1.07, z: 0, vx: 0, vz: 0, life: 0, active: false });
    }

    // Cube burst particle pool (non-graphic arcade energy cubes!)
    for (let i = 0; i < 120; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x34d399,
        emissiveIntensity: 0.9,
        roughness: 0.2,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        mat,
        vx: 0,
        vy: 0,
        vz: 0,
        rx: 0,
        ry: 0,
        life: 0,
        maxLife: 0.5,
        scale: 1,
        active: false,
      });
    }
  }

  private spawnBurst(x: number, y: number, z: number, colorHex: number, count: number, speed = 7.5, scale = 1): void {
    let spawned = 0;
    for (const p of this.particles) {
      if (p.active) continue;
      p.active = true;
      p.life = 0.35 + Math.random() * 0.35;
      p.maxLife = p.life;
      p.scale = scale * (0.65 + Math.random() * 0.7);
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(p.scale);
      p.mat.color.setHex(colorHex);
      p.mat.emissive.setHex(colorHex);
      const ang = Math.random() * Math.PI * 2;
      const spd = speed * (0.35 + Math.random() * 0.85);
      p.vx = Math.cos(ang) * spd;
      p.vy = 2.8 + Math.random() * 5.2;
      p.vz = Math.sin(ang) * spd;
      p.rx = (Math.random() - 0.5) * 10;
      p.ry = (Math.random() - 0.5) * 10;
      p.mesh.visible = true;
      spawned++;
      if (spawned >= count) break;
    }
  }

  private createZombieEntity(kind: ZombieKind, x: number, z: number): ZombieEntity {
    const root = new THREE.Group();
    root.position.set(x, 0, z);
    const bodyPivot = new THREE.Group();
    root.add(bodyPivot);

    const isRunner = kind === 'runner';
    const isBrute = kind === 'brute';
    const scale = isBrute ? 1.38 : isRunner ? 0.92 : 1.02;
    bodyPivot.scale.setScalar(scale);

    const skinColor = 0x4ade80; // Stylized mint-green
    const accentColor = isBrute ? 0xa78bfa : isRunner ? 0xfb7185 : 0x059669;
    const eyeColor = isBrute ? 0xfbbf24 : isRunner ? 0xfde047 : 0xffb347;

    const bodyMat = new THREE.MeshStandardMaterial({
      color: skinColor,
      emissive: 0x064e3b,
      emissiveIntensity: 0.16,
      roughness: 0.55,
    });
    const accentMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: isBrute ? 0.35 : 0.22,
      roughness: 0.42,
    });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 });
    const eyeMat = new THREE.MeshBasicMaterial({ color: eyeColor });

    // Hunched torso
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.64, 0.36), accentMat);
    torso.position.set(0, 1.06, 0.05);
    torso.rotation.x = 0.22;
    torso.castShadow = true;
    bodyPivot.add(torso);

    // Brute shoulder armor pads
    if (isBrute) {
      [-0.4, 0.4].forEach((sx) => {
        const pad = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), accentMat);
        pad.position.set(sx, 1.32, 0.06);
        bodyPivot.add(pad);
      });
    }

    // Stylized rounded mint head
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.42), bodyMat);
    head.position.set(0, 1.62, 0.14);
    head.rotation.x = 0.14;
    head.castShadow = true;
    bodyPivot.add(head);

    // Glowing amber eyes
    [-0.12, 0.12].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), eyeMat);
      eye.position.set(ex, 1.66, 0.35);
      bodyPivot.add(eye);
    });

    // Runner sporty coral headband
    if (isRunner) {
      const band = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.46), accentMat);
      band.position.set(0, 1.77, 0.14);
      bodyPivot.add(band);
    }

    // Outstretched zombie arms
    const buildArm = (side: number): THREE.Group => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.38, 1.28, 0.12);
      pivot.rotation.x = -1.25; // Classic arcade zombie reach
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.18), bodyMat);
      arm.position.set(0, -0.26, 0);
      arm.castShadow = true;
      pivot.add(arm);
      bodyPivot.add(pivot);
      return pivot;
    };
    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);

    // Legs
    const buildLeg = (side: number): THREE.Group => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.15, 0.72, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.66, 0.22), darkMat);
      leg.position.set(0, -0.34, 0);
      leg.castShadow = true;
      pivot.add(leg);
      bodyPivot.add(pivot);
      return pivot;
    };
    const leftLeg = buildLeg(-1);
    const rightLeg = buildLeg(1);

    // Overhead HP bar (visible only when damaged)
    const hpBarGroup = new THREE.Group();
    hpBarGroup.position.set(0, isBrute ? 3.05 : 2.38, 0);
    const hpBg = new THREE.Mesh(this.hpBgGeo, this.hpBgMat);
    const hpFillMat = new THREE.MeshBasicMaterial({ color: isBrute ? 0xa78bfa : isRunner ? 0xfb7185 : 0x34d399, side: THREE.DoubleSide });
    const hpFillMesh = new THREE.Mesh(this.hpFillGeo, hpFillMat);
    hpFillMesh.position.z = 0.01;
    hpBarGroup.add(hpBg, hpFillMesh);
    hpBarGroup.visible = false;
    root.add(hpBarGroup);

    // Contact shadow
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(0.55 * scale, 16),
      new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.28, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.03;
    root.add(shadow);

    this.scene.add(root);

    const maxHp = isBrute ? 3 : isRunner ? 1 : 2;
    const speed = isBrute ? 3.0 + Math.random() * 0.45 : isRunner ? 6.6 + Math.random() * 0.85 : 3.9 + Math.random() * 0.7;

    // Spawn ring burst telegraph
    this.spawnBurst(x, 0.35, z, accentColor, 8, 4.2, 0.85);

    return {
      id: this.nextZombieId++,
      kind,
      root,
      bodyPivot,
      leftArm,
      rightArm,
      leftLeg,
      rightLeg,
      bodyMat,
      accentMat,
      hpBarGroup,
      hpFillMesh,
      baseEmissive: 0x064e3b,
      x,
      z,
      vx: 0,
      vz: 0,
      yaw: 0,
      radius: isBrute ? 0.82 : 0.56,
      speed,
      hp: maxHp,
      maxHp,
      damage: isBrute ? 26 : isRunner ? 14 : 16,
      points: isBrute ? 200 : isRunner ? 125 : 100,
      walkPhase: Math.random() * Math.PI * 2,
      hitFlash: 0,
      spawnTimer: 0.45,
      alive: true,
    };
  }

  private spawnMedOrb(x: number, z: number, padIndex: number): void {
    const g = new THREE.Group();
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 1),
      new THREE.MeshStandardMaterial({
        color: 0x34d399,
        emissive: 0x10b981,
        emissiveIntensity: 1.4,
        roughness: 0.15,
      })
    );
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.055, 8, 22),
      new THREE.MeshBasicMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.85 })
    );
    halo.rotation.x = Math.PI / 2;
    g.add(core, halo);
    g.position.set(x, 1.0, z);
    this.scene.add(g);

    this.medOrbs.push({
      mesh: g,
      x,
      z,
      bobPhase: Math.random() * Math.PI * 2,
      life: padIndex >= 0 ? 999 : 14,
      padIndex,
      active: true,
    });
  }

  private spawnOverdrivePickup(x: number, z: number): void {
    const g = new THREE.Group();
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.46, 0),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x06b6d4,
        emissiveIntensity: 1.9,
        roughness: 0.1,
        metalness: 0.3,
      })
    );
    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.72, 0.06, 8, 24),
      new THREE.MeshBasicMaterial({ color: 0xa5f3fc, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending })
    );
    outerRing.rotation.x = Math.PI / 2;
    const innerRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.54, 0.04, 8, 20),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 })
    );
    innerRing.rotation.x = Math.PI / 3;
    g.add(crystal, outerRing, innerRing);
    g.position.set(x, 1.15, z);
    this.scene.add(g);

    this.overdriveOrbs.push({
      mesh: g,
      x,
      z,
      bobPhase: Math.random() * Math.PI * 2,
      life: 16,
      active: true,
    });
  }

  private queueWave(index: number): void {
    const def = WAVE_DEFS[index];
    if (!def) return;
    this.waveIndex = index;
    this.spawnQueue = def.map((kind, i) => ({
      kind,
      delay: 0.35 + i * (index === 0 ? 1.05 : index === 1 ? 0.82 : 0.68),
    }));
    this.spawnClock = 0;
    this.waveBannerTimer = 2.4;

    if (this.lastWaveAnnounced !== index) {
      this.lastWaveAnnounced = index;
      const label = index === 0 ? 'Wave 1: Mint Walkers incoming!' : index === 1 ? 'Wave 2: Runners & Brutes!' : 'Final Wave: Hold the Boardwalk!';
      this.ctx.onNotify(label, 'info');
      this.ctx.audio.playSwitch();
    }
  }

  private pickSpawnSpot(): { x: number; z: number } {
    // Pick a boardwalk edge spot far enough from the player
    for (let tries = 0; tries < 12; tries++) {
      const edge = Math.floor(Math.random() * 3); // 0=left, 1=right, 2=north storefronts edge
      let x = 0;
      let z = 0;
      if (edge === 0) {
        x = -PLAY_LIMIT + 1.2;
        z = -24 + Math.random() * 44;
      } else if (edge === 1) {
        x = PLAY_LIMIT - 1.2;
        z = -24 + Math.random() * 44;
      } else {
        x = -24 + Math.random() * 48;
        z = -PLAY_LIMIT + 1.4;
      }
      const dx = x - this.playerX;
      const dz = z - this.playerZ;
      if (dx * dx + dz * dz >= 15 * 15) {
        return { x, z };
      }
    }
    return { x: 0, z: -PLAY_LIMIT + 2 };
  }

  private tryDash(): void {
    if (this.finished || this.paused || this.dashCooldown > 0 || this.dashTimer > 0) return;
    let dx = 0;
    let dz = 0;
    if (this.keys.has('KeyW')) dz -= 1;
    if (this.keys.has('KeyS')) dz += 1;
    if (this.keys.has('KeyA')) dx -= 1;
    if (this.keys.has('KeyD')) dx += 1;

    if (dx === 0 && dz === 0) {
      dx = Math.sin(this.playerYaw);
      dz = Math.cos(this.playerYaw);
    } else {
      const len = Math.hypot(dx, dz);
      dx /= len;
      dz /= len;
    }

    this.dashDirX = dx;
    this.dashDirZ = dz;
    this.dashTimer = DASH_DURATION;
    this.dashCooldown = DASH_COOLDOWN;
    this.invulnTimer = Math.max(this.invulnTimer, DASH_DURATION + 0.14);
    this.ctx.audio.playDash();
    this.spawnBurst(this.playerX, 0.9, this.playerZ, 0x22d3ee, 10, 6.5, 0.8);
  }

  private tryFire(): void {
    if (this.finished || this.paused || this.fireCooldown > 0) return;
    const bolt = this.bolts.find((b) => !b.active);
    if (!bolt) return;

    this.fireCooldown = this.overdriveTimer > 0 ? FIRE_COOLDOWN * 0.5 : FIRE_COOLDOWN;
    this.muzzleTimer = 0.068;
    this.blasterRecoil = this.overdriveTimer > 0 ? 0.12 : 0.16;
    if (!this.ctx.getSettings().reducedMotion) {
      this.cameraShake = Math.max(this.cameraShake, this.overdriveTimer > 0 ? 0.075 : 0.1);
    }

    const dirX = Math.sin(this.playerYaw);
    const dirZ = Math.cos(this.playerYaw);
    // Offset slightly to the player's right hand blaster
    const rightX = Math.cos(this.playerYaw);
    const rightZ = -Math.sin(this.playerYaw);

    const sx = this.playerX + rightX * 0.44 + dirX * 0.95;
    const sz = this.playerZ + rightZ * 0.44 + dirZ * 0.95;

    bolt.active = true;
    bolt.x = sx;
    bolt.y = 1.08;
    bolt.z = sz;
    bolt.vx = dirX * BOLT_SPEED;
    bolt.vz = dirZ * BOLT_SPEED;
    bolt.life = BOLT_LIFETIME;
    bolt.mesh.position.set(sx, 1.08, sz);
    bolt.mesh.rotation.y = this.playerYaw;
    bolt.mesh.visible = true;

    this.ctx.audio.playPhase();
  }

  private resolveCircleObstacles(x: number, z: number, radius: number): { x: number; z: number } {
    let rx = Math.max(-PLAY_LIMIT, Math.min(PLAY_LIMIT, x));
    let rz = Math.max(-PLAY_LIMIT, Math.min(PLAY_LIMIT, z));

    for (const box of this.obstacles) {
      const closestX = Math.max(box.minX, Math.min(rx, box.maxX));
      const closestZ = Math.max(box.minZ, Math.min(rz, box.maxZ));
      const dx = rx - closestX;
      const dz = rz - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        const dist = Math.sqrt(distSq) || 0.001;
        const push = radius - dist;
        rx += (dx / dist) * push;
        rz += (dz / dist) * push;
      }
    }
    return { x: rx, z: rz };
  }

  private pointHitsObstacle(x: number, z: number): boolean {
    for (const box of this.obstacles) {
      if (x >= box.minX - 0.12 && x <= box.maxX + 0.12 && z >= box.minZ - 0.12 && z <= box.maxZ + 0.12) {
        return true;
      }
    }
    return false;
  }

  public mount(): void {
    if (this.mounted) return;
    this.mounted = true;
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.onWindowBlur);
    this.ctx.canvas.addEventListener('pointermove', this.onPointerMove);
    this.ctx.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointerup', this.onPointerUp);
  }

  public start(): void {
    this.resetState();
    this.pushHud();
  }

  public restart(): void {
    this.resetState();
    this.ctx.onNotify('Boardwalk reset! Clear all 3 waves.', 'info');
    this.pushHud();
  }

  private resetState(): void {
    this.finished = false;
    this.paused = false;
    this.result = null;
    this.attemptCounter++;

    this.playerX = 0;
    this.playerZ = 6;
    this.playerVx = 0;
    this.playerVz = 0;
    this.playerYaw = Math.PI;
    this.playerShield = MAX_SHIELD;
    this.invulnTimer = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.fireCooldown = 0;
    this.overdriveTimer = 0;
    this.overdriveSpawnTimer = 10;
    this.muzzleTimer = 0;
    this.blasterRecoil = 0;
    this.cameraShake = 0;
    this.muzzleLight.intensity = 0;

    this.kills = 0;
    this.score = 0;
    this.combo = 0;
    this.comboTimer = 0;
    this.bestCombo = 0;
    this.damageHits = 0;
    this.elapsedMs = 0;
    this.lastWaveAnnounced = -1;

    // Clear active bolts
    for (const b of this.bolts) {
      b.active = false;
      b.mesh.visible = false;
    }

    // Remove existing zombies
    for (const z of this.zombies) {
      this.scene.remove(z.root);
    }
    this.zombies = [];

    // Remove existing med-orbs
    for (const orb of this.medOrbs) {
      this.scene.remove(orb.mesh);
    }
    this.medOrbs = [];

    // Remove existing overdrive pickups
    for (const ov of this.overdriveOrbs) {
      this.scene.remove(ov.mesh);
    }
    this.overdriveOrbs = [];

    this.healthPads.forEach((pad, idx) => {
      pad.respawnTimer = idx === 2 ? 4 : 1.5;
    });

    this.avatar.root.position.set(this.playerX, 0, this.playerZ);
    this.avatar.root.rotation.y = this.playerYaw;
    this.queueWave(0);
  }

  public pause(): void {
    this.paused = true;
    this.keys.clear();
    this.pointerDown = false;
  }

  public resume(): void {
    this.paused = false;
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public triggerAction(action: string): void {
    if (action === 'fire') {
      this.tryFire();
    } else if (action === 'dash') {
      this.tryDash();
    }
  }

  public getScene(): THREE.Scene {
    return this.scene;
  }

  public getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  public getResult(): TrialResult | null {
    return this.result;
  }

  public getDiagnostics(): ModuleDiagnostics {
    let activeObjects = 0;
    const geometries = new Set<string>();
    const materials = new Set<string>();
    this.scene.traverse((obj) => {
      if (obj.visible) activeObjects++;
      if (obj instanceof THREE.Mesh) {
        geometries.add(obj.geometry.uuid);
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => materials.add(m.uuid));
      }
    });
    const aliveZombies = this.zombies.filter((z) => z.alive).length;
    return {
      moduleId: this.id,
      mounted: this.mounted,
      paused: this.paused,
      disposed: this.disposed,
      activeObjects,
      geometries: geometries.size,
      materials: materials.size,
      notes: `wave=${this.waveIndex + 1}/3 kills=${this.kills}/${TOTAL_ZOMBIES} alive=${aliveZombies} shield=${Math.round(this.playerShield)} score=${this.score}`,
    };
  }

  private completeRun(cleared: boolean): void {
    if (this.finished) return;
    this.finished = true;

    let medal: Medal = 'none';
    if (cleared) {
      if (this.score >= 1600) medal = 'gold';
      else if (this.score >= 1000) medal = 'silver';
      else medal = 'bronze';
    }

    const optionalObjectives: string[] = [];
    if (this.bestCombo >= 4) optionalObjectives.push(`Max Combo x${this.bestCombo}`);
    if (cleared && this.damageHits === 0) optionalObjectives.push('Untouched Boardwalk');
    if (cleared && this.score >= 1600) optionalObjectives.push('High-Score Ace');

    if (cleared) {
      this.ctx.audio.playVictory();
      this.ctx.onNotify('Boardwalk secured! All 3 waves cleared!', 'success');
    } else {
      this.ctx.audio.playInvalid();
      this.ctx.onNotify('Shield depleted! Try dashing around Brutes.', 'warn');
    }

    const result: TrialResult = {
      attemptId: `zombies-${Date.now()}-${this.attemptCounter}`,
      gameId: 'zombies' as TrialResult['gameId'],
      completed: cleared,
      score: this.score,
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.kills,
      collectiblesTotal: TOTAL_ZOMBIES,
      optionalObjectives,
      deathsOrFalls: cleared ? 0 : 1,
      completedAt: Date.now(),
      summaryNote: cleared
        ? `Cleared all 3 waves (${this.kills}/${TOTAL_ZOMBIES}) • Max combo x${Math.max(1, this.bestCombo)}`
        : `Reached Wave ${this.waveIndex + 1} • Eliminated ${this.kills}/${TOTAL_ZOMBIES}`,
    };

    this.result = result;
    this.pushHud();
    this.ctx.onComplete(result);
  }

  public update(deltaTime: number): void {
    if (this.disposed) return;
    const dt = Math.min(deltaTime, 0.05);
    this.worldTime += dt;

    // Gentle living ocean & swaying palm trees even when paused/finished
    if (this.oceanTex) {
      this.oceanTex.offset.x += dt * 0.025;
      this.oceanTex.offset.y += dt * 0.015;
    }
    for (const palm of this.palms) {
      palm.crown.rotation.z = Math.sin(this.worldTime * 1.15 + palm.phase) * 0.065;
      palm.crown.rotation.x = Math.cos(this.worldTime * 0.85 + palm.phase) * 0.04;
    }

    if (this.paused) return;

    // Update pooled cube particles regardless of finished state
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      p.vy -= 18 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y = Math.max(0.1, p.mesh.position.y + p.vy * dt);
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += p.rx * dt;
      p.mesh.rotation.y += p.ry * dt;
      const ratio = Math.max(0, p.life / p.maxLife);
      p.mesh.scale.setScalar(p.scale * ratio);
    }

    if (this.finished) {
      this.updateCamera(dt);
      return;
    }

    this.elapsedMs += dt * 1000;
    this.waveBannerTimer = Math.max(0, this.waveBannerTimer - dt);
    this.invulnTimer = Math.max(0, this.invulnTimer - dt);
    this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    this.fireCooldown = Math.max(0, this.fireCooldown - dt);
    this.overdriveTimer = Math.max(0, this.overdriveTimer - dt);
    this.muzzleTimer = Math.max(0, this.muzzleTimer - dt);
    this.blasterRecoil = Math.max(0, this.blasterRecoil - dt * 1.8);
    this.cameraShake = Math.max(0, this.cameraShake - dt * 2.4);

    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) {
        this.combo = 0;
      }
    }

    this.updatePlayer(dt);
    this.updateWaves(dt);
    this.updateBolts(dt);
    this.updateZombies(dt);
    this.updateHealthPadsAndOrbs(dt);
    this.updateCamera(dt);

    this.hudTimer += dt;
    if (this.hudTimer >= 0.08) {
      this.hudTimer = 0;
      this.pushHud();
    }
  }

  private updatePlayer(dt: number): void {
    // Camera-relative movement on XZ (camera sits toward +Z looking toward -Z)
    let moveX = 0;
    let moveZ = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) moveZ -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) moveZ += 1;
    if (this.keys.has('KeyA')) moveX -= 1;
    if (this.keys.has('KeyD')) moveX += 1;

    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.playerVx = this.dashDirX * DASH_SPEED;
      this.playerVz = this.dashDirZ * DASH_SPEED;
      if (Math.random() < 0.65) {
        this.spawnBurst(this.playerX, 0.9, this.playerZ, 0x22d3ee, 1, 2.5, 0.55);
      }
    } else {
      const len = Math.hypot(moveX, moveZ);
      const targetVx = len > 0 ? (moveX / len) * PLAYER_SPEED : 0;
      const targetVz = len > 0 ? (moveZ / len) * PLAYER_SPEED : 0;
      const blend = Math.min(1, dt * (len > 0 ? PLAYER_ACCEL * 0.28 : 14));
      this.playerVx += (targetVx - this.playerVx) * blend;
      this.playerVz += (targetVz - this.playerVz) * blend;
    }

    const resolved = this.resolveCircleObstacles(
      this.playerX + this.playerVx * dt,
      this.playerZ + this.playerVz * dt,
      PLAYER_RADIUS
    );
    this.playerX = resolved.x;
    this.playerZ = resolved.z;

    // Aim: ArrowLeft/Right turn fallback OR mouse raycast on y=1.0 plane
    let usedArrowTurn = false;
    if (this.keys.has('ArrowLeft')) {
      this.playerYaw += TURN_SPEED * dt;
      usedArrowTurn = true;
    }
    if (this.keys.has('ArrowRight')) {
      this.playerYaw -= TURN_SPEED * dt;
      usedArrowTurn = true;
    }
    if (!usedArrowTurn && this.pointerActive) {
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      if (this.raycaster.ray.intersectPlane(this.aimPlane, this.aimHitPoint)) {
        const dx = this.aimHitPoint.x - this.playerX;
        const dz = this.aimHitPoint.z - this.playerZ;
        if (dx * dx + dz * dz > 0.16) {
          this.playerYaw = Math.atan2(dx, dz);
        }
      }
    }

    // Continuous fire while holding mouse or Space/F
    if (this.pointerDown || this.keys.has('Space') || this.keys.has('KeyF')) {
      this.tryFire();
    }

    // Update avatar visual & animation
    this.avatar.root.position.set(this.playerX, 0, this.playerZ);
    this.avatar.root.rotation.y = this.playerYaw;
    const speedRatio = Math.min(1, Math.hypot(this.playerVx, this.playerVz) / PLAYER_SPEED);
    this.avatar.animate(dt, speedRatio, true);

    // Blaster recoil, muzzle flash & point light burst
    this.blasterGroup.position.z = 0.36 - this.blasterRecoil;
    this.muzzleFlash.visible = this.muzzleTimer > 0;
    if (this.muzzleFlash.visible) {
      this.muzzleFlash.rotation.z += dt * 28;
      this.muzzleFlash.scale.setScalar(0.85 + Math.random() * 0.45);
      this.muzzleLight.intensity = 6.0 * (this.muzzleTimer / 0.068);
    } else {
      this.muzzleLight.intensity = 0;
    }

    // Invuln / dash / overdrive shield ring feedback
    const ringMat = this.shieldRing.material as THREE.MeshBasicMaterial;
    if (this.dashTimer > 0) {
      ringMat.color.setHex(0x22d3ee);
      ringMat.opacity = 0.85;
      this.shieldRing.scale.setScalar(1.22);
    } else if (this.invulnTimer > 0) {
      ringMat.color.setHex(0xfde047);
      ringMat.opacity = 0.35 + Math.abs(Math.sin(this.worldTime * 22)) * 0.45;
      this.shieldRing.scale.setScalar(1.05);
    } else if (this.overdriveTimer > 0) {
      ringMat.color.setHex(0x38bdf8);
      ringMat.opacity = 0.45 + Math.abs(Math.sin(this.worldTime * 14)) * 0.35;
      this.shieldRing.scale.setScalar(1.12);
    } else {
      ringMat.opacity = 0;
    }

    // Position ground aim reticle ahead of player
    const ax = this.playerX + Math.sin(this.playerYaw) * 4.8;
    const az = this.playerZ + Math.cos(this.playerYaw) * 4.8;
    this.aimReticle.position.set(
      Math.max(-PLAY_LIMIT, Math.min(PLAY_LIMIT, ax)),
      0.06,
      Math.max(-PLAY_LIMIT, Math.min(PLAY_LIMIT, az))
    );
  }

  private updateWaves(dt: number): void {
    if (this.spawnQueue.length > 0) {
      this.spawnClock += dt;
      while (this.spawnQueue.length > 0 && this.spawnClock >= this.spawnQueue[0].delay) {
        const entry = this.spawnQueue.shift()!;
        const spot = this.pickSpawnSpot();
        this.zombies.push(this.createZombieEntity(entry.kind, spot.x, spot.z));
      }
    }

    const aliveCount = this.zombies.filter((z) => z.alive).length;
    if (this.spawnQueue.length === 0 && aliveCount === 0) {
      if (this.waveIndex < WAVE_DEFS.length - 1) {
        this.queueWave(this.waveIndex + 1);
      } else {
        this.completeRun(true);
      }
    }
  }

  private updateBolts(dt: number): void {
    for (const b of this.bolts) {
      if (!b.active) continue;
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.mesh.position.set(b.x, b.y, b.z);

      if (
        b.life <= 0 ||
        Math.abs(b.x) > HALF_BOARD ||
        Math.abs(b.z) > HALF_BOARD
      ) {
        b.active = false;
        b.mesh.visible = false;
        continue;
      }

      if (this.pointHitsObstacle(b.x, b.z)) {
        b.active = false;
        b.mesh.visible = false;
        this.spawnBurst(b.x, 1.05, b.z, 0x67e8f9, 5, 5.5, 0.55);
        continue;
      }

      // Check hit against alive zombies
      for (const z of this.zombies) {
        if (!z.alive || z.spawnTimer > 0.25) continue;
        const dx = b.x - z.x;
        const dz = b.z - z.z;
        const hitR = z.radius + BOLT_RADIUS + 0.12;
        if (dx * dx + dz * dz <= hitR * hitR) {
          b.active = false;
          b.mesh.visible = false;
          this.damageZombie(z, b.vx, b.vz);
          break;
        }
      }
    }
  }

  private damageZombie(z: ZombieEntity, bvx: number, bvz: number): void {
    z.hp -= 1;
    z.hitFlash = 0.1;
    z.bodyMat.emissive.setHex(0xffffff);
    z.bodyMat.emissiveIntensity = 1.6;

    // Slight crisp knockback
    const bLen = Math.hypot(bvx, bvz) || 1;
    z.vx += (bvx / bLen) * (z.kind === 'brute' ? 3.5 : 6.2);
    z.vz += (bvz / bLen) * (z.kind === 'brute' ? 3.5 : 6.2);

    this.spawnBurst(z.x, 1.25, z.z, 0xa5f3fc, 5, 5.8, 0.65);

    if (z.hp <= 0) {
      z.alive = false;
      this.scene.remove(z.root);

      const burstColor = z.kind === 'brute' ? 0xa78bfa : z.kind === 'runner' ? 0xfb7185 : 0x34d399;
      this.spawnBurst(z.x, 1.1, z.z, burstColor, 14, 8.8, z.kind === 'brute' ? 1.2 : 0.95);
      this.spawnBurst(z.x, 1.2, z.z, 0xfde047, 6, 7.2, 0.72);

      this.kills++;
      this.combo = this.comboTimer > 0 ? Math.min(5, this.combo + 1) : 1;
      this.comboTimer = COMBO_WINDOW;
      this.bestCombo = Math.max(this.bestCombo, this.combo);
      const comboBonus = (this.combo - 1) * 35;
      this.score += z.points + comboBonus;
      this.cameraShake = Math.max(this.cameraShake, z.kind === 'brute' ? 0.24 : 0.12);
      this.ctx.audio.playClear(this.combo);

      // Occasional Shield Med-Orb or Rapid-Fire Overdrive drop
      const dropChance = z.kind === 'brute' ? 0.42 : 0.16;
      const ovChance = z.kind === 'brute' ? 0.28 : 0.1;
      if (Math.random() < ovChance && this.overdriveOrbs.length < 2) {
        this.spawnOverdrivePickup(z.x, z.z);
      } else if (Math.random() < dropChance && this.medOrbs.length < 6) {
        this.spawnMedOrb(z.x, z.z, -1);
      }
    } else {
      z.hpBarGroup.visible = true;
      const ratio = Math.max(0.02, z.hp / z.maxHp);
      z.hpFillMesh.scale.x = ratio;
      z.hpFillMesh.position.x = -(1 - ratio) * 0.51;
      this.ctx.audio.playDrop();
    }
  }

  private updateZombies(dt: number): void {
    const aliveList = this.zombies.filter((z) => z.alive);

    for (let i = 0; i < aliveList.length; i++) {
      const z = aliveList[i];

      if (z.spawnTimer > 0) {
        z.spawnTimer -= dt;
        const emerge = 1 - Math.max(0, z.spawnTimer / 0.45);
        z.root.position.y = -0.7 * (1 - emerge);
      } else {
        z.root.position.y = 0;
      }

      // Hit flash recovery
      if (z.hitFlash > 0) {
        z.hitFlash -= dt;
        if (z.hitFlash <= 0) {
          z.bodyMat.emissive.setHex(z.baseEmissive);
          z.bodyMat.emissiveIntensity = 0.16;
        }
      }

      // Steer toward player
      const dx = this.playerX - z.x;
      const dz = this.playerZ - z.z;
      const dist = Math.hypot(dx, dz) || 0.001;
      let moveX = (dx / dist) * z.speed;
      let moveZ = (dz / dist) * z.speed;

      // Soft separation between zombies so they fan out cleanly
      for (let j = 0; j < aliveList.length; j++) {
        if (i === j) continue;
        const other = aliveList[j];
        const sx = z.x - other.x;
        const sz = z.z - other.z;
        const minSep = z.radius + other.radius + 0.18;
        const sdSq = sx * sx + sz * sz;
        if (sdSq < minSep * minSep && sdSq > 0.0001) {
          const sd = Math.sqrt(sdSq);
          const push = (minSep - sd) * 4.5;
          moveX += (sx / sd) * push;
          moveZ += (sz / sd) * push;
        }
      }

      // Decay knockback velocity
      z.vx *= Math.exp(-8 * dt);
      z.vz *= Math.exp(-8 * dt);

      const resolved = this.resolveCircleObstacles(
        z.x + (moveX + z.vx) * dt,
        z.z + (moveZ + z.vz) * dt,
        z.radius
      );
      z.x = resolved.x;
      z.z = resolved.z;
      z.yaw = Math.atan2(dx, dz);

      z.root.position.x = z.x;
      z.root.position.z = z.z;
      z.root.rotation.y = z.yaw;

      // Hunched arcade walk swing
      z.walkPhase += dt * (z.kind === 'runner' ? 13 : z.kind === 'brute' ? 5.8 : 8.2);
      const swing = Math.sin(z.walkPhase);
      z.leftLeg.rotation.x = swing * 0.58;
      z.rightLeg.rotation.x = -swing * 0.58;
      z.leftArm.rotation.x = -1.25 + swing * 0.24;
      z.rightArm.rotation.x = -1.25 - swing * 0.24;
      z.bodyPivot.rotation.z = swing * (z.kind === 'brute' ? 0.065 : 0.045);

      // Billboard overhead HP bar toward camera
      if (z.hpBarGroup.visible) {
        z.hpBarGroup.lookAt(this.camera.position);
      }

      // Contact with player
      if (this.invulnTimer <= 0 && z.spawnTimer <= 0) {
        const hitDist = z.radius + PLAYER_RADIUS + 0.12;
        if (dist < hitDist) {
          this.playerShield = Math.max(0, this.playerShield - z.damage);
          this.damageHits++;
          this.invulnTimer = INVULN_DURATION;
          this.combo = 0;
          this.comboTimer = 0;
          this.cameraShake = 0.34;

          // Fair knockback away from zombie
          const kb = this.resolveCircleObstacles(
            this.playerX + (dx / dist) * 2.2,
            this.playerZ + (dz / dist) * 2.2,
            PLAYER_RADIUS
          );
          this.playerX = kb.x;
          this.playerZ = kb.z;

          this.ctx.audio.playInvalid();
          this.spawnBurst(this.playerX, 1.1, this.playerZ, 0xfb7185, 10, 7.0, 0.85);

          if (this.playerShield <= 0) {
            this.completeRun(false);
            return;
          }
        }
      }
    }

    // Prune defeated zombies from array periodically
    if (this.zombies.length > 20) {
      this.zombies = this.zombies.filter((z) => z.alive);
    }
  }

  private updateHealthPadsAndOrbs(dt: number): void {
    // Health pads periodically glow and spawn a Shield Med-Orb if empty
    this.healthPads.forEach((pad, idx) => {
      pad.ringMesh.rotation.z += dt * 1.4;
      const hasOrb = this.medOrbs.some((o) => o.active && o.padIndex === idx);
      if (!hasOrb) {
        pad.respawnTimer -= dt;
        if (pad.respawnTimer <= 0) {
          this.spawnMedOrb(pad.x, pad.z, idx);
          pad.respawnTimer = PAD_RESPAWN_TIME;
        }
      }
    });

    for (const orb of this.medOrbs) {
      if (!orb.active) continue;
      orb.bobPhase += dt * 3.1;
      orb.mesh.position.y = 1.05 + Math.sin(orb.bobPhase) * 0.22;
      orb.mesh.rotation.y += dt * 2.2;

      if (orb.padIndex < 0) {
        orb.life -= dt;
        if (orb.life <= 0) {
          orb.active = false;
          this.scene.remove(orb.mesh);
          continue;
        }
      }

      const dx = this.playerX - orb.x;
      const dz = this.playerZ - orb.z;
      if (dx * dx + dz * dz <= (PLAYER_RADIUS + MED_ORB_RADIUS) * (PLAYER_RADIUS + MED_ORB_RADIUS)) {
        orb.active = false;
        this.scene.remove(orb.mesh);
        if (orb.padIndex >= 0) {
          this.healthPads[orb.padIndex].respawnTimer = PAD_RESPAWN_TIME;
        }
        const before = this.playerShield;
        this.playerShield = Math.min(MAX_SHIELD, this.playerShield + MED_ORB_HEAL);
        const gained = Math.round(this.playerShield - before);
        this.spawnBurst(orb.x, 1.0, orb.z, 0x34d399, 10, 6.2, 0.78);
        this.ctx.audio.playPickup();
        this.ctx.onNotify(gained > 0 ? `+${gained} Shield restored!` : 'Shield full! +50 Bonus', 'success');
        if (gained === 0) this.score += 50;
      }
    }

    this.medOrbs = this.medOrbs.filter((o) => o.active);

    // Periodic Rapid-Fire Overdrive pickup spawn on boardwalk
    this.overdriveSpawnTimer -= dt;
    if (this.overdriveSpawnTimer <= 0 && this.overdriveOrbs.length === 0) {
      this.overdriveSpawnTimer = 18;
      const sx = -10 + Math.random() * 20;
      const sz = -10 + Math.random() * 14;
      this.spawnOverdrivePickup(sx, sz);
    }

    for (const ov of this.overdriveOrbs) {
      if (!ov.active) continue;
      ov.bobPhase += dt * 3.8;
      ov.mesh.position.y = 1.12 + Math.sin(ov.bobPhase) * 0.25;
      ov.mesh.rotation.y += dt * 3.2;
      ov.life -= dt;
      if (ov.life <= 0) {
        ov.active = false;
        this.scene.remove(ov.mesh);
        continue;
      }

      const dx = this.playerX - ov.x;
      const dz = this.playerZ - ov.z;
      if (dx * dx + dz * dz <= (PLAYER_RADIUS + OVERDRIVE_RADIUS) * (PLAYER_RADIUS + OVERDRIVE_RADIUS)) {
        ov.active = false;
        this.scene.remove(ov.mesh);
        this.overdriveTimer = OVERDRIVE_DURATION;
        this.score += 75;
        this.spawnBurst(ov.x, 1.1, ov.z, 0x22d3ee, 16, 8.2, 0.85);
        this.ctx.audio.playPortal();
        this.ctx.onNotify('OVERDRIVE! 2x Rapid-Fire (5s)', 'success');
      }
    }
    this.overdriveOrbs = this.overdriveOrbs.filter((o) => o.active);
  }

  private updateCamera(dt: number): void {
    const reduced = this.ctx.getSettings().reducedMotion;
    const lookAheadX = Math.sin(this.playerYaw) * 1.6;
    const lookAheadZ = Math.cos(this.playerYaw) * 1.6;

    const targetX = THREE.MathUtils.clamp(this.playerX + lookAheadX * 0.45, -24, 24);
    const targetZ = THREE.MathUtils.clamp(this.playerZ + 16.5 + lookAheadZ * 0.25, -8, 42);
    const targetY = 14.8;

    const smooth = Math.min(1, dt * 6.5);
    this.camera.position.x += (targetX - this.camera.position.x) * smooth;
    this.camera.position.y += (targetY - this.camera.position.y) * smooth;
    this.camera.position.z += (targetZ - this.camera.position.z) * smooth;

    const shakeAmp = reduced ? 0 : this.cameraShake;
    const sx = (Math.random() - 0.5) * shakeAmp;
    const sy = (Math.random() - 0.5) * shakeAmp;

    this.camera.lookAt(
      this.playerX + lookAheadX * 0.4 + sx,
      1.2 + sy,
      this.playerZ - 1.4 + lookAheadZ * 0.35
    );
  }

  private pushHud(): void {
    const dashReady = 1 - Math.max(0, Math.min(1, this.dashCooldown / DASH_COOLDOWN));
    const alive = this.zombies.filter((z) => z.alive).length;
    const metrics = [
      { label: 'Wave', value: `${this.waveIndex + 1}/3`, accent: '#fbbf24' },
      { label: 'Elims', value: `${this.kills}/${TOTAL_ZOMBIES}`, accent: '#34d399' },
      { label: 'Shield', value: `${Math.round(this.playerShield)}`, accent: this.playerShield > 35 ? '#22d3ee' : '#fb7185' },
      { label: 'Score', value: `${this.score}`, accent: '#f8fafc' },
    ];
    if (this.combo > 1) {
      metrics.push({ label: 'Combo', value: `x${this.combo}`, accent: '#f472b6' });
    }
    if (this.overdriveTimer > 0) {
      metrics.push({ label: 'Overdrive', value: `${this.overdriveTimer.toFixed(1)}s`, accent: '#22d3ee' });
    }

    this.ctx.onHudUpdate({
      title: 'Sunset Outbreak',
      objective: 'Clear all 3 waves of boardwalk zombies with your plasma blaster!',
      metrics,
      statusHint:
        this.waveBannerTimer > 0
          ? `Wave ${this.waveIndex + 1} • ${alive + this.spawnQueue.length} hostiles`
          : 'WASD Move • Mouse/Arrows Aim • Click/Space/F Fire • Shift Dash',
      phaseLabel: `Wave ${this.waveIndex + 1}`,
      phaseColor: this.waveIndex === 2 ? '#fb7185' : this.waveIndex === 1 ? '#fbbf24' : '#34d399',
      dashCooldownRatio: dashReady,
    });
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.mounted = false;

    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.onWindowBlur);
    this.ctx.canvas.removeEventListener('pointermove', this.onPointerMove);
    this.ctx.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointerup', this.onPointerUp);

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          const anyM = m as THREE.MeshStandardMaterial;
          if (anyM.map) anyM.map.dispose();
          m.dispose();
        });
      }
    });
    this.oceanTex?.dispose();
    this.oceanTex = null;
  }
}
