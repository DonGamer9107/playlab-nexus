import * as THREE from 'three';
import type { GameContext, GameModule, Medal, ModuleDiagnostics, TrialResult } from '../types';
import { createHexDeckTexture } from '../services/textures';

// Arena playfield constants (XZ plane, Y up)
const ARENA_HALF_W = 8.4;
const ARENA_BACK_Z = -11.2;
const ARENA_MISS_Z = 9.4;
const PADDLE_Z = 7.35;
const PADDLE_W = 3.5;
const PADDLE_H = 0.46;
const PADDLE_D = 0.88;
const PADDLE_SPEED = 14.5;

const ORB_RADIUS = 0.44;
const ORB_BASE_SPEED = 11.8;
const ORB_MAX_SPEED = 20.5;
const MAX_FIXED_STEP = 1 / 120;
const SUBSTEPS = 4;

const LOWER_TIER_Y = 0.72;
const UPPER_TIER_Y = 1.68;

const CORNER_SIZE = 2.6; // 45-degree slanted corner bumpers at back-left and back-right

const PARTICLE_POOL_SIZE = 96;
const TRAIL_POOL_SIZE = 14;
const STARTING_LIVES = 3;

interface PrismTarget {
  id: number;
  mesh: THREE.Group;
  bodyMat: THREE.MeshStandardMaterial;
  x: number;
  y: number;
  z: number;
  hx: number;
  hy: number;
  hz: number;
  tier: 0 | 1;
  isBonus: boolean;
  alive: boolean;
  baseX: number;
  moveAmp: number;
  moveSpeed: number;
  movePhase: number;
  bobPhase: number;
  points: number;
  color: number;
}

interface PooledParticle {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  maxLife: number;
  active: boolean;
}

interface BumperFlash {
  mat: THREE.MeshStandardMaterial;
  baseIntensity: number;
  timer: number;
}

function createOceanCanvasTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#06b6d4');
  grad.addColorStop(0.5, '#0891b2');
  grad.addColorStop(1, '#0ea5e9');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Soft sunlit caustic wave streaks
  for (let i = 0; i < 42; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 10 + Math.random() * 28;
    ctx.strokeStyle = `rgba(224, 247, 255, ${0.08 + Math.random() * 0.14})`;
    ctx.lineWidth = 2 + Math.random() * 2;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r * 0.55, (Math.random() - 0.5) * 0.6, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createArenaGridTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, size, size);

  // Subtle sunlit marble veining
  for (let i = 0; i < 18; i++) {
    ctx.strokeStyle = `rgba(148, 163, 184, ${0.07 + Math.random() * 0.06})`;
    ctx.lineWidth = 1.5 + Math.random() * 3;
    ctx.beginPath();
    const y0 = Math.random() * size;
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(
      size * 0.3, y0 + (Math.random() - 0.5) * 60,
      size * 0.7, y0 + (Math.random() - 0.5) * 60,
      size, y0 + (Math.random() - 0.5) * 40
    );
    ctx.stroke();
  }

  // Crisp cyan inlay grid for ball trajectory reading
  ctx.strokeStyle = 'rgba(6, 182, 212, 0.22)';
  ctx.lineWidth = 2;
  const step = 64;
  for (let p = 0; p <= size; p += step) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(size, p);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class BounceReactorModule implements GameModule {
  public readonly id = 'bounce' as const;

  private ctx!: GameContext;
  private scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;

  private targetGroup = new THREE.Group();
  private particleGroup = new THREE.Group();
  private cloudGroup = new THREE.Group();

  private oceanMesh!: THREE.Mesh;
  private oceanTex!: THREE.CanvasTexture;
  private deckTex!: { map: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture };
  private arenaGridTex!: THREE.CanvasTexture;

  private paddleGroup = new THREE.Group();
  private paddleCoreMat!: THREE.MeshStandardMaterial;
  private paddleX = 0;
  private paddleTilt = 0;
  private paddleRecoil = 0;

  private orbGroup = new THREE.Group();
  private orbCoreMat!: THREE.MeshStandardMaterial;
  private orbHaloMat!: THREE.MeshBasicMaterial;
  private orbShadow!: THREE.Mesh;
  private orbPos = new THREE.Vector3(0, LOWER_TIER_Y, PADDLE_Z - 0.95);
  private orbVel = new THREE.Vector3(0, 0, 0);
  private orbSpeed = ORB_BASE_SPEED;
  private orbLaunched = false;
  private orbSpin = 0;
  private targetOrbY = LOWER_TIER_Y;
  private orbTrail: { mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
  private trailTimer = 0;
  private trailIndex = 0;

  private targets: PrismTarget[] = [];
  private totalTargets = 0;
  private targetsDestroyed = 0;

  private particles: PooledParticle[] = [];
  private particleGeo = new THREE.OctahedronGeometry(0.16, 0);
  private trailGeo = new THREE.SphereGeometry(0.28, 8, 8);
  private bumperFlashes: Record<string, BumperFlash> = {};
  private missLineMat!: THREE.MeshBasicMaterial;

  // Input state
  private keys = new Set<string>();
  private touchDir: -1 | 0 | 1 = 0;
  private dragging = false;
  private dragPointerId: number | null = null;
  private dragLastX = 0;

  // Gameplay state
  private lives = STARTING_LIVES;
  private score = 0;
  private combo = 0;
  private maxCombo = 0;
  private elapsedMs = 0;
  private animTime = 0;
  private shakeTimer = 0;
  private shakeAmp = 0;
  private bounceCooldown = 0;
  private aimAngle = 0;
  private attemptCounter = 0;
  private lastResultSentAttempt = '';

  private running = false;
  private paused = false;
  private disposed = false;
  private completed = false;
  private gameOver = false;
  private result: TrialResult | null = null;

  private raycaster = new THREE.Raycaster();
  private groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -LOWER_TIER_Y);
  private hitPoint = new THREE.Vector3();

  // Shared disposable geometries for targets & arena
  private prismGeo = new THREE.OctahedronGeometry(0.72, 0);
  private bonusGeo = new THREE.BoxGeometry(1.45, 0.72, 0.92);

  public create(context: GameContext): void {
    this.ctx = context;
    this.scene.background = new THREE.Color(0x74cbff);
    this.scene.fog = new THREE.FogExp2(0xcdeeff, 0.0115);

    this.camera = new THREE.PerspectiveCamera(
      48,
      Math.max(1, window.innerWidth) / Math.max(1, window.innerHeight),
      0.1,
      240
    );
    this.camera.position.set(0, 17.6, 18.8);
    this.camera.lookAt(0, 0.4, -0.8);

    // Bright sunlit coastal resort lighting
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x38bdf8, 1.25);
    const sun = new THREE.DirectionalLight(0xfff7dc, 1.75);
    sun.position.set(14, 26, 16);
    const rim = new THREE.DirectionalLight(0x67e8f9, 0.85);
    rim.position.set(-16, 12, -14);
    const coralFill = new THREE.DirectionalLight(0xfecdd3, 0.42);
    coralFill.position.set(12, 8, -18);
    this.scene.add(hemi, sun, rim, coralFill);

    this.oceanTex = createOceanCanvasTexture();
    this.deckTex = createHexDeckTexture();
    this.arenaGridTex = createArenaGridTexture();

    this.buildEnvironment();
    this.buildArena();
    this.buildPaddle();
    this.buildOrbAndTrail();
    this.buildParticlePool();

    this.scene.add(this.targetGroup);
    this.scene.add(this.particleGroup);
    this.scene.add(this.cloudGroup);

    this.resetMatchState();
    this.pushHud();
  }

  private buildEnvironment(): void {
    // Sparkling turquoise ocean below (y = -6)
    const oceanGeo = new THREE.PlaneGeometry(240, 240, 1, 1);
    const oceanMat = new THREE.MeshStandardMaterial({
      map: this.oceanTex,
      color: 0x0ea5e9,
      roughness: 0.24,
      metalness: 0.12,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    this.oceanMesh.rotation.x = -Math.PI / 2;
    this.oceanMesh.position.y = -6;
    this.scene.add(this.oceanMesh);

    // Distant sunlit horizon ring for crisp coastal depth
    const foamGeo = new THREE.RingGeometry(15.5, 17.8, 48);
    const foamMat = new THREE.MeshBasicMaterial({
      color: 0xe0f7ff,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const foamRing = new THREE.Mesh(foamGeo, foamMat);
    foamRing.rotation.x = -Math.PI / 2;
    foamRing.position.set(0, -5.88, -1);
    this.scene.add(foamRing);

    // Subtle distant pastel coastal islands framing the horizon
    const islandPalette = [0xfef3c7, 0xdcfce7, 0xe0f2fe, 0xffe4e6];
    const islandSpecs: [number, number, number, number][] = [
      [-34, -26, 8.5, 4.2],
      [36, -24, 9.2, 4.8],
      [-26, -42, 11.0, 6.2],
      [28, -46, 10.5, 5.6],
      [0, -54, 14.0, 3.8],
    ];
    for (let i = 0; i < islandSpecs.length; i++) {
      const [ix, iz, r, h] = islandSpecs[i];
      const island = new THREE.Mesh(
        new THREE.CylinderGeometry(r * 0.65, r, h, 7),
        new THREE.MeshStandardMaterial({
          color: islandPalette[i % islandPalette.length],
          roughness: 0.85,
          metalness: 0.02,
        })
      );
      island.position.set(ix, -6 + h * 0.5 - 0.2, iz);
      this.scene.add(island);
    }

    // Fluffy sunlit cumulus clouds drifting overhead in distance
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.9,
      metalness: 0,
      emissive: 0xe0f2fe,
      emissiveIntensity: 0.16,
    });
    const puffGeo = new THREE.SphereGeometry(2.1, 10, 8);
    const cloudPositions: [number, number, number, number][] = [
      [-24, 10, -28, 1.2],
      [22, 12, -32, 1.35],
      [-8, 14, -40, 1.5],
      [30, 8, -16, 1.0],
      [-32, 9, -12, 1.05],
    ];
    for (const [cx, cy, cz, sc] of cloudPositions) {
      const cluster = new THREE.Group();
      for (let p = -1; p <= 1; p++) {
        const puff = new THREE.Mesh(puffGeo, cloudMat);
        puff.position.set(p * 1.9, p === 0 ? 0.55 : 0, (p % 2) * 0.4);
        puff.scale.set(p === 0 ? 1.2 : 0.9, 0.72, 0.9);
        cluster.add(puff);
      }
      cluster.position.set(cx, cy, cz);
      cluster.scale.setScalar(sc);
      this.cloudGroup.add(cluster);
    }
  }

  private buildArena(): void {
    const playW = ARENA_HALF_W * 2;
    const playD = ARENA_MISS_Z - ARENA_BACK_Z;
    const centerZ = (ARENA_BACK_Z + ARENA_MISS_Z) * 0.5;

    // White-marble floating island pedestal underneath arena
    const marbleDeckMat = new THREE.MeshStandardMaterial({
      map: this.deckTex.map,
      bumpMap: this.deckTex.bumpMap,
      bumpScale: 0.08,
      color: 0xffffff,
      roughness: 0.42,
      metalness: 0.06,
    });
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(playW + 2.8, 1.4, playD + 2.6),
      marbleDeckMat
    );
    plinth.position.set(0, -0.95, centerZ);
    this.scene.add(plinth);

    // Lower sandstone/coastal under-hull tapering toward ocean
    const hull = new THREE.Mesh(
      new THREE.CylinderGeometry(13.2, 7.6, 5.2, 8),
      new THREE.MeshStandardMaterial({ color: 0xefe5d4, roughness: 0.85, metalness: 0.02 })
    );
    hull.rotation.y = Math.PI / 8;
    hull.position.set(0, -3.7, centerZ);
    this.scene.add(hull);

    // Crisp white-marble playfield surface with cyan trajectory grid inlay
    const floorMat = new THREE.MeshStandardMaterial({
      map: this.arenaGridTex,
      color: 0xffffff,
      roughness: 0.28,
      metalness: 0.08,
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(playW, playD), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -0.02, centerZ);
    this.scene.add(floor);

    // Subtle glowing tier guide line showing upper prism zone
    const tierZone = new THREE.Mesh(
      new THREE.PlaneGeometry(playW - 0.8, 5.6),
      new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0.08,
      })
    );
    tierZone.rotation.x = -Math.PI / 2;
    tierZone.position.set(0, 0.01, -5.8);
    this.scene.add(tierZone);

    // White marble side & back structural walls + turquoise glowing bumper rails
    const marbleWallMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.32,
      metalness: 0.1,
    });

    const makeBumperMat = (key: string, color = 0x06b6d4): THREE.MeshStandardMaterial => {
      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.42,
        roughness: 0.2,
        metalness: 0.25,
      });
      this.bumperFlashes[key] = { mat, baseIntensity: 0.42, timer: 0 };
      return mat;
    };

    const wallThick = 0.72;
    const wallH = 1.25;

    // Left wall & bumper
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, wallH, playD + 0.8), marbleWallMat);
    leftWall.position.set(-ARENA_HALF_W - wallThick * 0.5, wallH * 0.5 - 0.1, centerZ);
    this.scene.add(leftWall);

    const leftRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.42, playD - 0.4),
      makeBumperMat('left', 0x06b6d4)
    );
    leftRail.position.set(-ARENA_HALF_W - 0.06, 0.58, centerZ + 0.1);
    this.scene.add(leftRail);

    // Right wall & bumper
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallThick, wallH, playD + 0.8), marbleWallMat);
    rightWall.position.set(ARENA_HALF_W + wallThick * 0.5, wallH * 0.5 - 0.1, centerZ);
    this.scene.add(rightWall);

    const rightRail = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.42, playD - 0.4),
      makeBumperMat('right', 0x06b6d4)
    );
    rightRail.position.set(ARENA_HALF_W + 0.06, 0.58, centerZ + 0.1);
    this.scene.add(rightRail);

    // Back wall & bumper
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(playW + wallThick * 2, wallH + 0.45, wallThick), marbleWallMat);
    backWall.position.set(0, (wallH + 0.45) * 0.5 - 0.1, ARENA_BACK_Z - wallThick * 0.5);
    this.scene.add(backWall);

    const backRail = new THREE.Mesh(
      new THREE.BoxGeometry(playW - 0.2, 0.46, 0.24),
      makeBumperMat('back', 0x22d3ee)
    );
    backRail.position.set(0, 0.65, ARENA_BACK_Z - 0.06);
    this.scene.add(backRail);

    // 45-degree slanted corner bumpers at back-left and back-right
    const bumperLen = Math.hypot(CORNER_SIZE, CORNER_SIZE) + 0.15;
    const cornerGeo = new THREE.BoxGeometry(bumperLen, 0.85, 0.42);

    const leftCorner = new THREE.Mesh(cornerGeo, makeBumperMat('cornerL', 0x14b8a6));
    leftCorner.position.set(
      -ARENA_HALF_W + CORNER_SIZE * 0.5,
      0.56,
      ARENA_BACK_Z + CORNER_SIZE * 0.5
    );
    leftCorner.rotation.y = Math.PI / 4;
    this.scene.add(leftCorner);

    const rightCorner = new THREE.Mesh(cornerGeo, makeBumperMat('cornerR', 0x14b8a6));
    rightCorner.position.set(
      ARENA_HALF_W - CORNER_SIZE * 0.5,
      0.56,
      ARENA_BACK_Z + CORNER_SIZE * 0.5
    );
    rightCorner.rotation.y = -Math.PI / 4;
    this.scene.add(rightCorner);

    // Bottom miss line (soft coral warning strip)
    this.missLineMat = new THREE.MeshBasicMaterial({
      color: 0xfb7185,
      transparent: true,
      opacity: 0.45,
    });
    const missLine = new THREE.Mesh(new THREE.BoxGeometry(playW, 0.08, 0.2), this.missLineMat);
    missLine.position.set(0, 0.04, ARENA_MISS_Z - 0.2);
    this.scene.add(missLine);

    // 4 sunlit corner resort pylons with glowing turquoise caps
    const pylonGeo = new THREE.CylinderGeometry(0.42, 0.52, 2.35, 12);
    const capGeo = new THREE.SphereGeometry(0.32, 12, 10);
    const capMat = new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    const corners: [number, number][] = [
      [-ARENA_HALF_W - 0.45, ARENA_BACK_Z - 0.45],
      [ARENA_HALF_W + 0.45, ARENA_BACK_Z - 0.45],
      [-ARENA_HALF_W - 0.45, ARENA_MISS_Z + 0.1],
      [ARENA_HALF_W + 0.45, ARENA_MISS_Z + 0.1],
    ];
    for (const [px, pz] of corners) {
      const pylon = new THREE.Mesh(pylonGeo, marbleWallMat);
      pylon.position.set(px, 1.05, pz);
      this.scene.add(pylon);
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.set(px, 2.4, pz);
      this.scene.add(cap);
    }
  }

  private buildPaddle(): void {
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.22,
      metalness: 0.35,
    });
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(PADDLE_W, PADDLE_H, PADDLE_D),
      bodyMat
    );
    this.paddleGroup.add(body);

    // Bright cyan/gold glowing front deflector strip
    this.paddleCoreMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.8,
      roughness: 0.15,
      metalness: 0.3,
    });
    const frontStrip = new THREE.Mesh(
      new THREE.BoxGeometry(PADDLE_W - 0.24, PADDLE_H * 0.56, 0.2),
      this.paddleCoreMat
    );
    frontStrip.position.set(0, 0.04, -PADDLE_D * 0.46);
    this.paddleGroup.add(frontStrip);

    // Gold wing end-caps for clear visual edges
    const capMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.5,
    });
    const capGeo = new THREE.BoxGeometry(0.28, PADDLE_H + 0.06, PADDLE_D + 0.08);
    const leftCap = new THREE.Mesh(capGeo, capMat);
    leftCap.position.x = -PADDLE_W * 0.5 + 0.08;
    const rightCap = new THREE.Mesh(capGeo, capMat);
    rightCap.position.x = PADDLE_W * 0.5 - 0.08;
    this.paddleGroup.add(leftCap, rightCap);

    // Soft glowing ground shadow under paddle
    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(PADDLE_W + 0.6, PADDLE_D + 0.6),
      new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.25,
      })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -0.34;
    this.paddleGroup.add(shadow);

    this.paddleGroup.position.set(0, 0.46, PADDLE_Z);
    this.scene.add(this.paddleGroup);
  }

  private buildOrbAndTrail(): void {
    this.orbCoreMat = new THREE.MeshStandardMaterial({
      color: 0xfffbeb,
      emissive: 0x06b6d4,
      emissiveIntensity: 1.15,
      roughness: 0.1,
      metalness: 0.2,
    });
    const core = new THREE.Mesh(new THREE.SphereGeometry(ORB_RADIUS, 20, 20), this.orbCoreMat);
    this.orbGroup.add(core);

    // Equatorial gold ring spins with ball velocity
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(ORB_RADIUS * 1.15, 0.065, 8, 24),
      new THREE.MeshStandardMaterial({
        color: 0xfde047,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.7,
        roughness: 0.2,
        metalness: 0.6,
      })
    );
    ring.rotation.x = Math.PI * 0.35;
    this.orbGroup.add(ring);

    // Soft additive halo
    this.orbHaloMat = new THREE.MeshBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Mesh(new THREE.SphereGeometry(ORB_RADIUS * 1.55, 14, 14), this.orbHaloMat);
    this.orbGroup.add(halo);

    this.scene.add(this.orbGroup);

    // Crisp ground shadow directly beneath the orb for instant 3D height readability
    this.orbShadow = new THREE.Mesh(
      new THREE.CircleGeometry(ORB_RADIUS * 1.05, 16),
      new THREE.MeshBasicMaterial({
        color: 0x0c4a6e,
        transparent: true,
        opacity: 0.26,
      })
    );
    this.orbShadow.rotation.x = -Math.PI / 2;
    this.orbShadow.position.y = 0.025;
    this.scene.add(this.orbShadow);

    // Pooled trail spheres
    for (let i = 0; i < TRAIL_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x22d3ee,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.trailGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.orbTrail.push({ mesh, mat });
    }
  }

  private buildParticlePool(): void {
    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.particleGroup.add(mesh);
      this.particles.push({
        mesh,
        mat,
        vx: 0,
        vy: 0,
        vz: 0,
        life: 0,
        maxLife: 0.5,
        active: false,
      });
    }
  }

  private clearTargets(): void {
    for (const t of this.targets) {
      this.targetGroup.remove(t.mesh);
      t.bodyMat.dispose();
    }
    this.targets = [];
  }

  private spawnTargets(): void {
    this.clearTargets();

    const lowerPalette = [0x06b6d4, 0x10b981, 0xf472b6, 0x38bdf8, 0xfb923c];
    const upperPalette = [0xa855f7, 0xf43f5e, 0x2dd4bf, 0xfacc15];
    let id = 0;

    // Tier 0 (lower sunlit tier): 2 rows × 5 columns = 10 prisms
    const rows0 = [-3.2, -5.0];
    for (let r = 0; r < rows0.length; r++) {
      const z = rows0[r];
      for (let c = 0; c < 5; c++) {
        const x = (c - 2) * 2.75;
        const color = lowerPalette[(c + r * 2) % lowerPalette.length];
        this.addPrismTarget(id++, x, LOWER_TIER_Y, z, 0, false, color, 45, 0, 0);
      }
    }

    // Tier 1 (upper sunlit tier): 2 rows × 4 columns = 8 prisms
    const rows1 = [-6.95, -8.8];
    for (let r = 0; r < rows1.length; r++) {
      const z = rows1[r];
      for (let c = 0; c < 4; c++) {
        const x = (c - 1.5) * 3.15;
        const color = upperPalette[(c + r) % upperPalette.length];
        this.addPrismTarget(id++, x, UPPER_TIER_Y, z, 1, false, color, 60, 0, 0);
      }
    }

    // 2 moving bonus gold prisms sweeping across mid-arena & upper-back rail
    this.addPrismTarget(id++, -2.8, LOWER_TIER_Y + 0.12, -1.15, 0, true, 0xfbbf24, 125, 3.8, 1.55);
    this.addPrismTarget(id++, 2.8, UPPER_TIER_Y + 0.08, -10.05, 1, true, 0xfb7185, 125, 4.4, -1.85);

    this.totalTargets = this.targets.length; // 18 + 2 = 20
    this.targetsDestroyed = 0;
  }

  private addPrismTarget(
    id: number,
    x: number,
    y: number,
    z: number,
    tier: 0 | 1,
    isBonus: boolean,
    color: number,
    points: number,
    moveAmp: number,
    moveSpeed: number
  ): void {
    const group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({
      color,
      emissive: color,
      emissiveIntensity: isBonus ? 0.68 : 0.38,
      roughness: 0.18,
      metalness: 0.25,
    });

    const core = new THREE.Mesh(isBonus ? this.bonusGeo : this.prismGeo, bodyMat);
    if (!isBonus) {
      core.scale.set(1.25, 0.85, 0.92);
    }
    group.add(core);

    // Subtle energy tether connecting prism cleanly to the marble deck for depth perception
    const tetherH = Math.max(0.15, y - 0.15);
    const tether = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, tetherH, 6),
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: isBonus ? 0.42 : 0.22,
      })
    );
    tether.position.y = -tetherH * 0.5 - 0.1;
    group.add(tether);

    // Small glowing ring on upper tier or bonus targets
    if (isBonus || tier === 1) {
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(isBonus ? 0.82 : 0.64, 0.045, 6, 18),
        new THREE.MeshBasicMaterial({
          color: isBonus ? 0xfef08a : 0xffffff,
          transparent: true,
          opacity: isBonus ? 0.72 : 0.38,
        })
      );
      halo.rotation.x = Math.PI / 2;
      group.add(halo);
    }

    group.position.set(x, y, z);
    this.targetGroup.add(group);

    this.targets.push({
      id,
      mesh: group,
      bodyMat,
      x,
      y,
      z,
      hx: isBonus ? 0.86 : 0.82,
      hy: 0.78, // Generous vertical capture so sunlit tiers always feel crisp & fair
      hz: isBonus ? 0.58 : 0.66,
      tier,
      isBonus,
      alive: true,
      baseX: x,
      moveAmp,
      moveSpeed,
      movePhase: id * 1.1,
      bobPhase: id * 0.65,
      points,
      color,
    });
  }

  private resetMatchState(): void {
    this.lives = STARTING_LIVES;
    this.score = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.elapsedMs = 0;
    this.completed = false;
    this.gameOver = false;
    this.result = null;
    this.paddleX = 0;
    this.paddleTilt = 0;
    this.paddleRecoil = 0;
    this.touchDir = 0;
    this.bounceCooldown = 0;
    this.aimAngle = 0.22;
    this.attemptCounter += 1;

    this.spawnTargets();
    this.parkOrbOnPaddle();
    this.hideAllTrail();
  }

  private parkOrbOnPaddle(): void {
    this.orbLaunched = false;
    this.orbSpeed = ORB_BASE_SPEED;
    this.targetOrbY = LOWER_TIER_Y;
    this.orbPos.set(this.paddleX, LOWER_TIER_Y, PADDLE_Z - 0.92);
    this.orbVel.set(0, 0, 0);
    this.orbGroup.position.copy(this.orbPos);
    this.orbShadow.position.set(this.orbPos.x, 0.025, this.orbPos.z);
  }

  private hideAllTrail(): void {
    for (const t of this.orbTrail) {
      t.mesh.visible = false;
      t.mat.opacity = 0;
    }
  }

  private launchOrb(): void {
    if (this.orbLaunched || this.completed || this.gameOver || this.paused) return;
    this.orbLaunched = true;
    // Slight deterministic angle variation based on paddle position so launching feels intentional
    const bias = Math.max(-0.55, Math.min(0.55, this.paddleX / ARENA_HALF_W));
    const angle = bias * 0.55 + (this.aimAngle >= 0 ? 0.22 : -0.22);
    this.aimAngle = -this.aimAngle;
    this.orbSpeed = ORB_BASE_SPEED;
    this.orbVel.set(Math.sin(angle) * this.orbSpeed, 0, -Math.cos(angle) * this.orbSpeed);
    this.targetOrbY = LOWER_TIER_Y;
    this.paddleRecoil = 0.28;
    this.ctx.audio.playDash();
    this.emitBurst(this.orbPos.x, this.orbPos.y, this.orbPos.z, 0x67e8f9, 10, 4.5);
    this.pushHud();
  }

  public mount(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.ctx.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    window.addEventListener('pointercancel', this.onPointerUp);
  }

  public start(): void {
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public restart(): void {
    this.resetMatchState();
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public triggerAction(action: string): void {
    if (action === 'left') {
      this.touchDir = -1;
    } else if (action === 'right') {
      this.touchDir = 1;
    } else if (action === 'stop') {
      this.touchDir = 0;
    } else if (action === 'launch') {
      this.launchOrb();
    }
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    const k = e.key.toLowerCase();
    if (['arrowleft', 'arrowright', ' '].includes(k)) {
      e.preventDefault();
    }
    this.keys.add(k);
    if (!this.running || this.paused) return;

    if (k === ' ') {
      this.launchOrb();
    } else if (k === 'r') {
      this.restart();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.key.toLowerCase());
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (!this.running || this.paused || this.completed || this.gameOver) return;
    this.dragging = true;
    this.dragPointerId = e.pointerId;
    this.dragLastX = e.clientX;
    this.movePaddleToPointer(e.clientX, e.clientY);
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging || (this.dragPointerId !== null && e.pointerId !== this.dragPointerId)) return;
    if (!this.running || this.paused) return;
    const dx = e.clientX - this.dragLastX;
    this.dragLastX = e.clientX;
    if (!this.movePaddleToPointer(e.clientX, e.clientY)) {
      this.setPaddleX(this.paddleX + dx * 0.035);
    }
  };

  private onPointerUp = (e: PointerEvent): void => {
    if (this.dragPointerId === null || e.pointerId === this.dragPointerId) {
      this.dragging = false;
      this.dragPointerId = null;
    }
  };

  private movePaddleToPointer(clientX: number, clientY: number): boolean {
    const rect = this.ctx.canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const ndcY = -(((clientY - rect.top) / rect.height) * 2 - 1);
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    if (this.raycaster.ray.intersectPlane(this.groundPlane, this.hitPoint)) {
      this.setPaddleX(this.hitPoint.x);
      return true;
    }
    return false;
  }

  private setPaddleX(x: number): void {
    const maxPaddleX = ARENA_HALF_W - PADDLE_W * 0.5 - 0.14;
    const clamped = Math.max(-maxPaddleX, Math.min(maxPaddleX, x));
    const delta = clamped - this.paddleX;
    this.paddleX = clamped;
    this.paddleTilt = THREE.MathUtils.clamp(-delta * 0.5, -0.22, 0.22);
    if (!this.orbLaunched) {
      this.orbPos.x = this.paddleX;
    }
  }

  private emitBurst(x: number, y: number, z: number, color: number, count: number, speed: number): void {
    if (this.ctx.getSettings().reducedMotion) return;
    let spawned = 0;
    for (let i = 0; i < this.particles.length && spawned < count; i++) {
      const p = this.particles[i];
      if (p.active) continue;
      p.active = true;
      p.life = 0;
      p.maxLife = 0.34 + Math.random() * 0.28;
      p.mat.color.setHex(color);
      p.mat.opacity = 1;
      p.mesh.visible = true;
      p.mesh.position.set(x, y, z);
      p.mesh.scale.setScalar(0.85 + Math.random() * 0.7);
      const theta = Math.random() * Math.PI * 2;
      const spd = speed * (0.45 + Math.random() * 0.75);
      p.vx = Math.cos(theta) * spd;
      p.vy = 1.6 + Math.random() * 3.8;
      p.vz = Math.sin(theta) * spd;
      spawned++;
    }
  }

  private flashBumper(key: string): void {
    const b = this.bumperFlashes[key];
    if (!b) return;
    b.timer = 0.22;
    b.mat.emissiveIntensity = 1.85;
  }

  private triggerShake(amp: number, duration = 0.14): void {
    if (this.ctx.getSettings().reducedMotion) return;
    this.shakeAmp = Math.max(this.shakeAmp, amp);
    this.shakeTimer = Math.max(this.shakeTimer, duration);
  }

  private normalizeOrbSpeed(): void {
    const horizLen = Math.hypot(this.orbVel.x, this.orbVel.z);
    if (horizLen < 1e-4) {
      this.orbVel.set(0.25 * this.orbSpeed, 0, -0.97 * this.orbSpeed);
      return;
    }
    // Keep Z component healthy so the orb never gets stuck bouncing purely horizontally
    const minAbsZ = this.orbSpeed * 0.34;
    let vx = (this.orbVel.x / horizLen) * this.orbSpeed;
    let vz = (this.orbVel.z / horizLen) * this.orbSpeed;
    if (Math.abs(vz) < minAbsZ) {
      const signZ = vz >= 0 ? 1 : -1;
      vz = signZ * minAbsZ;
      const remX = Math.sqrt(Math.max(0.01, this.orbSpeed * this.orbSpeed - vz * vz));
      vx = (vx >= 0 ? 1 : -1) * remX;
    }
    this.orbVel.x = vx;
    this.orbVel.z = vz;
  }

  private stepPhysics(dt: number): void {
    // 1. Update paddle movement from keyboard/touch
    let dir = this.touchDir;
    if (this.keys.has('a') || this.keys.has('arrowleft')) dir = -1;
    else if (this.keys.has('d') || this.keys.has('arrowright')) dir = 1;
    if (dir !== 0) {
      this.setPaddleX(this.paddleX + dir * PADDLE_SPEED * dt);
    }

    // 2. Update moving bonus prisms
    for (const t of this.targets) {
      if (!t.alive) continue;
      if (t.moveAmp > 0) {
        t.movePhase += t.moveSpeed * dt;
        t.x = t.baseX + Math.sin(t.movePhase) * t.moveAmp;
        // Clamp cleanly inside walls
        const lim = ARENA_HALF_W - t.hx - 0.55;
        if (t.x > lim) t.x = lim;
        if (t.x < -lim) t.x = -lim;
      }
    }

    if (!this.orbLaunched || this.completed || this.gameOver) return;

    this.bounceCooldown = Math.max(0, this.bounceCooldown - dt);

    // 3. Move orb analytically
    this.orbPos.x += this.orbVel.x * dt;
    this.orbPos.z += this.orbVel.z * dt;
    // Smoothly track target sunlit tier height for crisp 3D arc feel
    this.orbPos.y = THREE.MathUtils.lerp(this.orbPos.y, this.targetOrbY, Math.min(1, dt * 8.5));
    this.orbSpin += dt * (4 + this.orbSpeed * 0.45);

    // 4. Side walls
    if (this.orbPos.x - ORB_RADIUS < -ARENA_HALF_W) {
      this.orbPos.x = -ARENA_HALF_W + ORB_RADIUS;
      this.orbVel.x = Math.abs(this.orbVel.x);
      this.flashBumper('left');
      this.emitBurst(-ARENA_HALF_W, this.orbPos.y, this.orbPos.z, 0x22d3ee, 6, 3.2);
      this.ctx.audio.playStep();
    } else if (this.orbPos.x + ORB_RADIUS > ARENA_HALF_W) {
      this.orbPos.x = ARENA_HALF_W - ORB_RADIUS;
      this.orbVel.x = -Math.abs(this.orbVel.x);
      this.flashBumper('right');
      this.emitBurst(ARENA_HALF_W, this.orbPos.y, this.orbPos.z, 0x22d3ee, 6, 3.2);
      this.ctx.audio.playStep();
    }

    // 5. Back wall
    if (this.orbPos.z - ORB_RADIUS < ARENA_BACK_Z) {
      this.orbPos.z = ARENA_BACK_Z + ORB_RADIUS;
      this.orbVel.z = Math.abs(this.orbVel.z);
      this.targetOrbY = UPPER_TIER_Y;
      this.flashBumper('back');
      this.emitBurst(this.orbPos.x, this.orbPos.y, ARENA_BACK_Z, 0x67e8f9, 8, 3.8);
      this.ctx.audio.playStep();
    }

    // 6. Slanted 45° corner bumpers (analytic half-space reflection)
    // Back-left corner: inward normal (+1, +1) / sqrt(2)
    const invSqrt2 = Math.SQRT1_2;
    const planeDistL =
      ((this.orbPos.x - (-ARENA_HALF_W)) + (this.orbPos.z - ARENA_BACK_Z)) * invSqrt2;
    const threshold = CORNER_SIZE * invSqrt2 + ORB_RADIUS;
    if (planeDistL < threshold) {
      const push = threshold - planeDistL;
      this.orbPos.x += invSqrt2 * push;
      this.orbPos.z += invSqrt2 * push;
      const vn = this.orbVel.x * invSqrt2 + this.orbVel.z * invSqrt2;
      if (vn < 0) {
        this.orbVel.x -= 2 * vn * invSqrt2;
        this.orbVel.z -= 2 * vn * invSqrt2;
        this.normalizeOrbSpeed();
        this.flashBumper('cornerL');
        this.emitBurst(this.orbPos.x, this.orbPos.y, this.orbPos.z, 0x2dd4bf, 9, 4.2);
        this.ctx.audio.playSwitch();
      }
    }

    // Back-right corner: inward normal (-1, +1) / sqrt(2)
    const planeDistR =
      ((ARENA_HALF_W - this.orbPos.x) + (this.orbPos.z - ARENA_BACK_Z)) * invSqrt2;
    if (planeDistR < threshold) {
      const push = threshold - planeDistR;
      this.orbPos.x -= invSqrt2 * push;
      this.orbPos.z += invSqrt2 * push;
      const vn = -this.orbVel.x * invSqrt2 + this.orbVel.z * invSqrt2;
      if (vn < 0) {
        this.orbVel.x += 2 * vn * invSqrt2;
        this.orbVel.z -= 2 * vn * invSqrt2;
        this.normalizeOrbSpeed();
        this.flashBumper('cornerR');
        this.emitBurst(this.orbPos.x, this.orbPos.y, this.orbPos.z, 0x2dd4bf, 9, 4.2);
        this.ctx.audio.playSwitch();
      }
    }

    // 7. Paddle collision (analytic sphere vs paddle AABB)
    const phx = PADDLE_W * 0.5;
    const phz = PADDLE_D * 0.5;
    const closestX = THREE.MathUtils.clamp(this.orbPos.x, this.paddleX - phx, this.paddleX + phx);
    const closestZ = THREE.MathUtils.clamp(this.orbPos.z, PADDLE_Z - phz, PADDLE_Z + phz);
    const dx = this.orbPos.x - closestX;
    const dz = this.orbPos.z - closestZ;
    const distSq = dx * dx + dz * dz;

    if (distSq <= ORB_RADIUS * ORB_RADIUS && this.orbVel.z > 0 && this.bounceCooldown <= 0) {
      this.bounceCooldown = 0.08;
      this.orbPos.z = PADDLE_Z - phz - ORB_RADIUS;
      const offset = THREE.MathUtils.clamp((this.orbPos.x - this.paddleX) / phx, -1, 1);
      const maxAngle = 1.08; // ~62 degrees max horizontal angle
      const angle = offset * maxAngle;
      // Subtle spin speed-up on every clean rebound
      this.orbSpeed = Math.min(ORB_MAX_SPEED, this.orbSpeed + 0.28 + Math.abs(offset) * 0.22);
      this.orbVel.x = Math.sin(angle) * this.orbSpeed;
      this.orbVel.z = -Math.cos(angle) * this.orbSpeed;
      this.normalizeOrbSpeed();

      // Switch target height smoothly toward upper tier on edge hits or lower tier on center hits
      this.targetOrbY = Math.abs(offset) > 0.45 ? UPPER_TIER_Y : LOWER_TIER_Y;
      this.combo = 0;
      this.paddleRecoil = 0.34;
      this.paddleCoreMat.emissiveIntensity = 1.9;
      this.ctx.audio.playLand();
      this.emitBurst(this.orbPos.x, this.orbPos.y, PADDLE_Z - phz, 0xfde047, 10, 4.4);
      this.pushHud();
    }

    // 8. Analytic Sphere-vs-AABB prism target collisions
    for (const t of this.targets) {
      if (!t.alive) continue;
      const cx = THREE.MathUtils.clamp(this.orbPos.x, t.x - t.hx, t.x + t.hx);
      const cy = THREE.MathUtils.clamp(this.orbPos.y, t.y - t.hy, t.y + t.hy);
      const cz = THREE.MathUtils.clamp(this.orbPos.z, t.z - t.hz, t.z + t.hz);
      const tx = this.orbPos.x - cx;
      const ty = this.orbPos.y - cy;
      const tz = this.orbPos.z - cz;
      const tDistSq = tx * tx + ty * ty + tz * tz;

      if (tDistSq <= ORB_RADIUS * ORB_RADIUS) {
        // Determine dominant axis for clean crisp reflection
        const penX = (t.hx + ORB_RADIUS) - Math.abs(this.orbPos.x - t.x);
        const penZ = (t.hz + ORB_RADIUS) - Math.abs(this.orbPos.z - t.z);
        if (penX < penZ) {
          this.orbVel.x = this.orbPos.x < t.x ? -Math.abs(this.orbVel.x) : Math.abs(this.orbVel.x);
          this.orbPos.x += this.orbPos.x < t.x ? -penX : penX;
        } else {
          this.orbVel.z = this.orbPos.z < t.z ? -Math.abs(this.orbVel.z) : Math.abs(this.orbVel.z);
          this.orbPos.z += this.orbPos.z < t.z ? -penZ : penZ;
        }
        this.normalizeOrbSpeed();
        this.destroyTarget(t);
        break; // One clean prism deflection per substep avoids double-reflection glitches
      }
    }

    // 9. Bottom miss line
    if (this.orbPos.z > ARENA_MISS_Z) {
      this.handleOrbMissed();
    }
  }

  private destroyTarget(t: PrismTarget): void {
    t.alive = false;
    t.mesh.visible = false;
    this.targetsDestroyed++;
    this.combo++;
    this.maxCombo = Math.max(this.maxCombo, this.combo);

    const comboBonus = Math.min(this.combo - 1, 6) * (t.isBonus ? 20 : 18);
    const earned = t.points + comboBonus;
    this.score += earned;

    // Slightly nudge speed up on prism smash
    this.orbSpeed = Math.min(ORB_MAX_SPEED, this.orbSpeed + (t.isBonus ? 0.35 : 0.14));
    this.normalizeOrbSpeed();

    // Alternate sunlit height tier subtly on hits for dramatic 3D sweep
    this.targetOrbY = t.tier === 0 ? UPPER_TIER_Y : LOWER_TIER_Y;

    this.emitBurst(t.x, t.y, t.z, t.color, t.isBonus ? 20 : 14, t.isBonus ? 6.8 : 5.2);
    this.triggerShake(t.isBonus ? 0.22 : 0.1, 0.12);

    if (this.combo >= 3 || t.isBonus) {
      this.ctx.audio.playClear(this.combo);
      this.ctx.onNotify(
        t.isBonus
          ? `Bonus Prism! +${earned} pts`
          : `${this.combo}× Combo! +${earned}`,
        'success'
      );
    } else {
      this.ctx.audio.playPickup();
    }

    if (this.targetsDestroyed >= this.totalTargets) {
      this.finishRun(true);
    } else {
      this.pushHud();
    }
  }

  private handleOrbMissed(): void {
    this.lives--;
    this.combo = 0;
    this.ctx.audio.playInvalid();
    this.triggerShake(0.28, 0.2);
    this.emitBurst(this.orbPos.x, 0.4, ARENA_MISS_Z - 0.3, 0xfb7185, 16, 4.8);
    this.hideAllTrail();

    if (this.lives <= 0) {
      this.finishRun(false);
    } else {
      this.parkOrbOnPaddle();
      this.ctx.onNotify(
        `Orb lost! ${this.lives} left — press Space to launch`,
        'warn'
      );
      this.pushHud();
    }
  }

  private finishRun(completed: boolean): void {
    if (this.completed || this.gameOver) return;
    if (completed) {
      this.completed = true;
      // Life preservation bonus on clear
      this.score += this.lives * 100;
      this.ctx.audio.playVictory();
      this.emitBurst(0, 1.4, -4, 0xfde047, 26, 7.5);
    } else {
      this.gameOver = true;
    }

    const medal: Medal = !completed
      ? 'none'
      : this.score >= 1400
      ? 'gold'
      : this.score >= 900
      ? 'silver'
      : 'bronze';

    const optionalObjectives: string[] = [];
    if (this.maxCombo >= 4) optionalObjectives.push(`Chain ${this.maxCombo}× prism combo`);
    if (completed && this.lives === STARTING_LIVES) optionalObjectives.push('Flawless — all 3 orbs kept');
    if (this.targets.filter((t) => t.isBonus && !t.alive).length === 2) {
      optionalObjectives.push('Both moving bonus prisms cleared');
    }

    const attemptId = `bounce-${this.attemptCounter}-${Date.now()}`;
    this.result = {
      attemptId,
      gameId: 'bounce',
      completed,
      score: Math.round(this.score),
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.targetsDestroyed,
      collectiblesTotal: this.totalTargets,
      optionalObjectives,
      deathsOrFalls: STARTING_LIVES - this.lives,
      completedAt: Date.now(),
      summaryNote: completed
        ? `All ${this.totalTargets} energy prisms shattered with ${this.lives} orb${this.lives === 1 ? '' : 's'} remaining!`
        : `Cleared ${this.targetsDestroyed}/${this.totalTargets} prisms before running out of orbs.`,
    };

    this.pushHud();
    if (this.lastResultSentAttempt !== attemptId) {
      this.lastResultSentAttempt = attemptId;
      this.ctx.onComplete(this.result);
    }
  }

  public update(deltaTime: number): void {
    if (!this.running || this.paused || this.disposed) return;

    const dt = Math.min(deltaTime, 0.05);
    this.animTime += dt;
    if (!this.completed && !this.gameOver) {
      this.elapsedMs += dt * 1000;
    }

    // Sub-stepped fixed physics for zero tunneling even at max orb speed
    const stepDt = Math.min(dt / SUBSTEPS, MAX_FIXED_STEP);
    for (let i = 0; i < SUBSTEPS; i++) {
      this.stepPhysics(stepDt);
    }

    // Animate ocean caustic drift & fluffy distant clouds
    this.oceanTex.offset.x += dt * 0.032;
    this.oceanTex.offset.y += dt * 0.018;
    this.cloudGroup.position.x = Math.sin(this.animTime * 0.08) * 1.4;

    // Update paddle visuals
    this.paddleRecoil = Math.max(0, this.paddleRecoil - dt * 2.4);
    this.paddleTilt = THREE.MathUtils.lerp(this.paddleTilt, 0, Math.min(1, dt * 10));
    this.paddleGroup.position.x = this.paddleX;
    this.paddleGroup.position.z = PADDLE_Z + this.paddleRecoil;
    this.paddleGroup.rotation.z = this.paddleTilt;
    this.paddleCoreMat.emissiveIntensity = THREE.MathUtils.lerp(
      this.paddleCoreMat.emissiveIntensity,
      0.78,
      Math.min(1, dt * 8)
    );

    // Update orb visuals & shadow
    this.orbGroup.position.copy(this.orbPos);
    this.orbGroup.rotation.x = this.orbSpin * 0.7;
    this.orbGroup.rotation.y = this.orbSpin;
    this.orbHaloMat.opacity = this.orbLaunched ? 0.34 + Math.sin(this.animTime * 10) * 0.06 : 0.25;
    this.orbShadow.position.set(this.orbPos.x, 0.025, this.orbPos.z);
    const shadowScale = Math.max(0.65, 1.15 - (this.orbPos.y - 0.5) * 0.22);
    this.orbShadow.scale.setScalar(shadowScale);

    // Update glowing orb trail
    if (this.orbLaunched && !this.ctx.getSettings().reducedMotion) {
      this.trailTimer += dt;
      if (this.trailTimer >= 0.024) {
        this.trailTimer = 0;
        const slot = this.orbTrail[this.trailIndex];
        this.trailIndex = (this.trailIndex + 1) % this.orbTrail.length;
        slot.mesh.visible = true;
        slot.mesh.position.copy(this.orbPos);
        slot.mesh.scale.setScalar(1);
        slot.mat.color.setHex(this.combo >= 3 ? 0xfde047 : 0x22d3ee);
        slot.mat.opacity = 0.55;
      }
    }
    for (const slot of this.orbTrail) {
      if (!slot.mesh.visible) continue;
      slot.mat.opacity -= dt * 2.2;
      slot.mesh.scale.multiplyScalar(Math.max(0.85, 1 - dt * 3.1));
      if (slot.mat.opacity <= 0.02) {
        slot.mesh.visible = false;
      }
    }

    // Animate prism target bob & rotation
    for (const t of this.targets) {
      if (!t.alive) continue;
      t.mesh.position.x = t.x;
      t.mesh.position.y = t.y + Math.sin(this.animTime * 2.4 + t.bobPhase) * 0.12;
      t.mesh.position.z = t.z;
      t.mesh.rotation.y += dt * (t.isBonus ? 1.8 : 0.85);
    }

    // Decay bumper rail impact flashes
    for (const key of Object.keys(this.bumperFlashes)) {
      const b = this.bumperFlashes[key];
      if (b.timer > 0) {
        b.timer = Math.max(0, b.timer - dt);
        b.mat.emissiveIntensity = b.baseIntensity + (b.timer / 0.22) * 1.4;
      }
    }
    this.missLineMat.opacity = 0.36 + Math.sin(this.animTime * 4) * 0.1;

    // Update pooled particles
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life += dt;
      if (p.life >= p.maxLife) {
        p.active = false;
        p.mesh.visible = false;
        continue;
      }
      const ratio = 1 - p.life / p.maxLife;
      p.vy -= 9.8 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += 5.2 * dt;
      p.mesh.rotation.y += 4.4 * dt;
      p.mesh.scale.setScalar(Math.max(0.15, ratio));
      p.mat.opacity = ratio;
    }

    // Subtle dynamic camera follow + micro shake
    const desiredCamX = this.paddleX * 0.2;
    let sx = 0;
    let sy = 0;
    if (this.shakeTimer > 0) {
      this.shakeTimer = Math.max(0, this.shakeTimer - dt);
      const decay = this.shakeTimer / 0.2;
      sx = (Math.random() - 0.5) * this.shakeAmp * decay;
      sy = (Math.random() - 0.5) * this.shakeAmp * decay;
    }
    this.camera.position.x = THREE.MathUtils.lerp(this.camera.position.x, desiredCamX, Math.min(1, dt * 4.5)) + sx;
    this.camera.position.y = 17.6 + sy;
    this.camera.position.z = 18.8;
    this.camera.lookAt(this.paddleX * 0.1, 0.4, -0.8);
  }

  private pushHud(): void {
    const orbs = '●'.repeat(Math.max(0, this.lives)) + '○'.repeat(Math.max(0, STARTING_LIVES - this.lives));
    this.ctx.onHudUpdate({
      title: 'Bounce Reactor',
      objective: 'Smash all energy prisms using angled 3D rebounds before losing 3 orbs.',
      metrics: [
        { label: 'Score', value: `${Math.round(this.score)}`, accent: '#06b6d4' },
        { label: 'Prisms', value: `${this.targetsDestroyed}/${this.totalTargets}`, accent: '#f59e0b' },
        { label: 'Orbs', value: orbs, accent: this.lives === 1 ? '#fb7185' : '#34d399' },
        ...(this.combo > 1 ? [{ label: 'Combo', value: `${this.combo}×`, accent: '#f472b6' }] : []),
      ],
      statusHint: !this.orbLaunched
        ? 'Press Space or tap Launch to fire the orb!'
        : 'A/D or Drag: Move deflector • Hit edges for sharp angles',
      touchControls: 'bounce',
    });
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
    return {
      moduleId: this.id,
      mounted: this.running,
      paused: this.paused,
      disposed: this.disposed,
      activeObjects: this.targets.filter((t) => t.alive).length,
      geometries: 2 + this.targets.length,
      materials: 4 + this.targets.length,
      notes: `score=${this.score}, lives=${this.lives}, combo=${this.combo}`,
    };
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = Math.max(1, width) / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.running = false;

    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    this.ctx.canvas.removeEventListener('pointerdown', this.onPointerDown);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    window.removeEventListener('pointercancel', this.onPointerUp);

    this.clearTargets();

    for (const p of this.particles) {
      p.mat.dispose();
    }
    this.particles = [];
    for (const t of this.orbTrail) {
      t.mat.dispose();
    }
    this.orbTrail = [];

    this.particleGeo.dispose();
    this.trailGeo.dispose();
    this.prismGeo.dispose();
    this.bonusGeo.dispose();

    this.oceanTex.dispose();
    this.arenaGridTex.dispose();
    this.deckTex.map.dispose();
    this.deckTex.bumpMap.dispose();

    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) m.dispose();
      }
    });
  }
}
