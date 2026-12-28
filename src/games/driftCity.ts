import * as THREE from 'three';
import type { GameContext, GameModule, Medal, ModuleDiagnostics, TrialResult } from '../types';
import {
  createAsphaltTexture,
  createBoardwalkTexture,
  createSandTexture,
  createSkyscraperTexture,
} from '../services/textures';

interface BuildingCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  height: number;
}

interface RampDef {
  x: number;
  z: number;
  width: number;
  length: number;
  height: number;
  dirX: number;
  dirZ: number;
  rightX: number;
  rightZ: number;
}

interface MarkerPos {
  x: number;
  z: number;
  rotY: number;
}

interface PalmDef {
  crown: THREE.Group;
  baseRotX: number;
  baseRotZ: number;
  phase: number;
  speed: number;
}

interface ParticleDef {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  baseScale: number;
  grow: number;
}

interface TrafficCar {
  group: THREE.Group;
  x: number;
  z: number;
  heading: number;
  speed: number;
  axis: 'loopCW' | 'loopCCW' | 'ns' | 'ew';
  t: number;
  dir: number;
  laneOffset: number;
  wheels: THREE.Mesh[];
}

interface RingGate {
  index: number;
  x: number;
  z: number;
  rotY: number;
  group: THREE.Group;
  ring: THREE.Mesh;
  ringMat: THREE.MeshStandardMaterial;
  pillarMats: THREE.MeshStandardMaterial[];
  passed: boolean;
}

type MissionId = 1 | 2 | 3 | 4;
type VehicleId = 'gtr' | 'hyper' | 'suv' | 'muscle';

interface VehicleSpec {
  id: VehicleId;
  name: string;
  bodyColor: number;
  accentColor: number;
  hudColor: string;
  topSpeed: number;
  boostSpeed: number;
  accel: number;
  boostAccel: number;
  grip: number;
  driftGrip: number;
  driftKick: number;
  steerRate: number;
  nitroCharge: number;
  ramPower: number;
  pitchScale: number;
  rollScale: number;
}

const VEHICLE_ORDER: VehicleId[] = ['gtr', 'hyper', 'suv', 'muscle'];

const VEHICLE_SPECS: Record<VehicleId, VehicleSpec> = {
  gtr: {
    id: 'gtr', name: 'GT-R Coupe', bodyColor: 0x06b6d4, accentColor: 0xf8fafc, hudColor: '#22d3ee',
    topSpeed: 44, boostSpeed: 60, accel: 35, boostAccel: 28,
    grip: 8.2, driftGrip: 1.85, driftKick: 0.36, steerRate: 2.25, nitroCharge: 26, ramPower: 1.0,
    pitchScale: 1.0, rollScale: 1.0,
  },
  hyper: {
    id: 'hyper', name: 'Hypercar', bodyColor: 0xff4d6d, accentColor: 0xfbbf24, hudColor: '#fb7185',
    topSpeed: 56, boostSpeed: 72, accel: 44, boostAccel: 34,
    grip: 9.0, driftGrip: 2.05, driftKick: 0.32, steerRate: 2.35, nitroCharge: 38, ramPower: 0.85,
    pitchScale: 0.8, rollScale: 0.78,
  },
  suv: {
    id: 'suv', name: 'Coastal SUV', bodyColor: 0x10b981, accentColor: 0xfef3c7, hudColor: '#34d399',
    topSpeed: 39, boostSpeed: 52, accel: 30, boostAccel: 24,
    grip: 7.4, driftGrip: 2.2, driftKick: 0.25, steerRate: 1.9, nitroCharge: 22, ramPower: 1.9,
    pitchScale: 1.35, rollScale: 1.35,
  },
  muscle: {
    id: 'muscle', name: 'Vice Muscle', bodyColor: 0x8b5cf6, accentColor: 0xffffff, hudColor: '#a78bfa',
    topSpeed: 46, boostSpeed: 62, accel: 39, boostAccel: 30,
    grip: 6.8, driftGrip: 1.45, driftKick: 0.52, steerRate: 2.2, nitroCharge: 32, ramPower: 1.3,
    pitchScale: 1.2, rollScale: 1.15,
  },
};

const CITY_HALF = 156;
const ISLAND_HALF = 170;
const CAR_RADIUS = 1.45;
const TRAFFIC_RADIUS = 1.5;
const TOTAL_MISSIONS = 4;
const GRAVITY = 28;

const DELIVERY_TIME_LIMIT = 45;
const STUNT_AIRTIME_GOAL = 2.5;
const DRIFT_FEVER_GOAL = 400;

export class DriftCityModule implements GameModule {
  public readonly id = 'driftcity' as const;
  private ctx!: GameContext;
  private scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;

  private oceanMesh!: THREE.Mesh;
  private oceanMat!: THREE.MeshStandardMaterial;
  private waterTime = 0;

  // Vehicle selection & live corner minimap
  private currentVehicle: VehicleId = 'gtr';
  private minimapCanvas: HTMLCanvasElement | null = null;
  private minimapCtx: CanvasRenderingContext2D | null = null;

  // Player car hierarchy
  private carRoot = new THREE.Group();
  private carBodyTilt = new THREE.Group();
  private frontWheelPivots: THREE.Group[] = [];
  private wheelMeshes: THREE.Mesh[] = [];
  private flameLeft!: THREE.Mesh;
  private flameRight!: THREE.Mesh;
  private brakeLightMat!: THREE.MeshStandardMaterial;

  // World data
  private colliders: BuildingCollider[] = [];
  private ramps: RampDef[] = [];
  private palms: PalmDef[] = [];
  private archMats: THREE.MeshStandardMaterial[] = [];
  private trafficCars: TrafficCar[] = [];
  private particles: ParticleDef[] = [];
  private particleGeo!: THREE.BoxGeometry;
  private skidPool: THREE.Mesh[] = [];
  private skidCursor = 0;
  private skidGeo!: THREE.PlaneGeometry;
  private skidMat!: THREE.MeshBasicMaterial;
  private skidTimer = 0;
  private clouds: { group: THREE.Group; baseX: number; speed: number }[] = [];
  private texturesToDispose: THREE.Texture[] = [];

  // Mission visuals
  private waypointGroup = new THREE.Group();
  private waypointBeamMat!: THREE.MeshBasicMaterial;
  private waypointRing!: THREE.Mesh;
  private waypointRingMat!: THREE.MeshStandardMaterial;
  private deliveryStops: MarkerPos[] = [
    { x: 0, z: -12, rotY: 0 },
    { x: 74, z: -48, rotY: 0 },
    { x: 74, z: 54, rotY: 0 },
    { x: -74, z: -14, rotY: 0 },
  ];
  private blitzRings: RingGate[] = [];

  // Input state
  private keys = new Set<string>();
  private touchNitro = false;
  private touchDrift = false;
  private dragActive = false;
  private lastDragX = 0;
  private lastDragY = 0;
  private orbitYawOffset = 0;
  private orbitPitchOffset = 0;

  // Vehicle physics state
  private carPos = new THREE.Vector3(0, 0, 26);
  private carVel = new THREE.Vector3(0, 0, 0);
  private carHeading = 0; // 0 faces -Z (North)
  private steerVisual = 0;
  private bodyPitch = 0;
  private bodyRoll = 0;
  private bodySquash = 0;
  private grounded = true;
  private airTime = 0;
  private wheelSpin = 0;
  private nitro = 65;
  private drifting = false;
  private boosting = false;
  private bumpCooldown = 0;
  private smokeTimer = 0;
  private lastRampTime = 0;

  // Flagship side mission state
  private activeMission: MissionId = 1;
  private completedMissions: [boolean, boolean, boolean, boolean] = [false, false, false, false];
  private deliveryIndex = 0;
  private deliveryTimeLeft = DELIVERY_TIME_LIMIT;
  private stuntAirtime = 0;
  private driftMissionPts = 0;
  private blitzCleared = 0;

  // Overall score & run tracking
  private totalScore = 0;
  private totalDriftPts = 0;
  private driftChain = 0;
  private driftChainTimer = 0;
  private totalJumps = 0;
  private elapsedMs = 0;
  private hudTimer = 0;
  private time = 0;
  private running = false;
  private paused = false;
  private disposed = false;
  private completed = false;
  private result: TrialResult | null = null;

  private readonly baseFov = 60;
  private readonly nitroFov = 72;

  public create(context: GameContext): void {
    this.ctx = context;
    this.scene.background = new THREE.Color(0x67c5ff);
    this.scene.fog = new THREE.Fog(0xcbeeff, 105, 315);

    const w = context.canvas.clientWidth || window.innerWidth;
    const h = context.canvas.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(this.baseFov, w / Math.max(1, h), 0.25, 520);

    this.particleGeo = new THREE.BoxGeometry(0.32, 0.32, 0.32);

    this.buildLights();
    this.buildSunsetSkyProps();
    this.buildIslandAndRoads();
    this.buildCoastalCauseway();
    this.buildParkPlazas();
    this.buildBuildings();
    this.buildStuntRamps();
    this.buildPalmsAndProps();
    this.buildBeachUmbrellas();
    this.buildCoastalArchways();
    this.buildBlitzRings();
    this.buildWaypointBeam();
    this.buildTraffic();
    this.buildSportsCoupe();
    this.buildParticlePool();
    this.buildSkidPool();

    this.resetCar(false);
    this.selectMission(1, false);
    this.updateCamera(1);

    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
    this.ctx.canvas.addEventListener('pointerdown', this.onPointerDown);
  }

  public mount(): void {
    this.paused = false;
    this.ensureMinimap();
  }

  private ensureMinimap(): void {
    if (this.minimapCanvas || this.disposed) return;
    const c = document.createElement('canvas');
    c.width = 136;
    c.height = 136;
    c.id = 'driftcity-minimap';
    c.style.cssText = [
      'position:fixed',
      'left:16px',
      'bottom:68px',
      'width:136px',
      'height:136px',
      'border-radius:14px',
      'border:2px solid rgba(255,255,255,0.65)',
      'box-shadow:0 8px 24px rgba(15,23,42,0.28)',
      'background:rgba(8,145,178,0.88)',
      'backdrop-filter:blur(6px)',
      'z-index:25',
      'pointer-events:none',
    ].join(';');
    document.body.appendChild(c);
    this.minimapCanvas = c;
    this.minimapCtx = c.getContext('2d');
  }

  private getCurrentDistrict(): string {
    if (this.carPos.z > 92) return 'Ocean Beach Pier';
    if (this.carPos.z > 40) return 'Ocean Beach';
    if (this.carPos.x > 40) return 'Marina Pier';
    if (this.carPos.x < -40) return 'Sunset Palms';
    return 'Vice Downtown';
  }

  private drawMinimap(): void {
    const ctx = this.minimapCtx;
    if (!ctx) return;
    const s = 136;
    const half = s * 0.5;
    const scale = s / 420; // Covers ~340x340 city + both causeway bridges
    const toX = (wx: number) => half + (wx - 12) * scale;
    const toY = (wz: number) => half + (wz - 12) * scale;

    ctx.clearRect(0, 0, s, s);
    // Turquoise ocean
    ctx.fillStyle = '#0891b2';
    ctx.fillRect(0, 0, s, s);

    // Golden beach + island deck
    ctx.fillStyle = '#f6d899';
    const isl = (ISLAND_HALF * 2 + 28) * scale;
    ctx.fillRect(toX(-ISLAND_HALF - 14), toY(-ISLAND_HALF - 14), isl, isl);
    ctx.fillStyle = '#e6e2d8';
    const deck = (CITY_HALF * 2 + 8) * scale;
    ctx.fillRect(toX(-CITY_HALF - 4), toY(-CITY_HALF - 4), deck, deck);

    // South Sunset Causeway + East Marina Bridge
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(toX(-11), toY(156), 22 * scale, 52 * scale);
    ctx.fillRect(toX(156), toY(-11), 52 * scale, 22 * scale);
    ctx.fillStyle = '#334155';
    ctx.fillRect(toX(-8), toY(156), 16 * scale, 52 * scale);
    ctx.fillRect(toX(156), toY(-8), 52 * scale, 16 * scale);

    // Inner + Outer Asphalt Highway Network
    ctx.fillStyle = '#334155';
    // Central cross avenues
    ctx.fillRect(toX(-10), toY(-143), 20 * scale, 286 * scale);
    ctx.fillRect(toX(-143), toY(-10), 286 * scale, 20 * scale);
    // Inner loop (±74)
    ctx.fillRect(toX(-85), toY(-85), 170 * scale, 22 * scale);
    ctx.fillRect(toX(-85), toY(63), 170 * scale, 22 * scale);
    ctx.fillRect(toX(-85), toY(-85), 22 * scale, 170 * scale);
    ctx.fillRect(toX(63), toY(-85), 22 * scale, 170 * scale);
    // Outer Coastal Highway Ring (±130)
    ctx.fillRect(toX(-142), toY(-142), 284 * scale, 24 * scale);
    ctx.fillRect(toX(-142), toY(118), 284 * scale, 24 * scale);
    ctx.fillRect(toX(-142), toY(-142), 24 * scale, 284 * scale);
    ctx.fillRect(toX(118), toY(-142), 24 * scale, 284 * scale);

    // Pastel building footprints
    ctx.fillStyle = 'rgba(255,143,163,0.9)';
    for (const b of this.colliders) {
      ctx.fillRect(toX(b.minX), toY(b.minZ), Math.max(1.5, (b.maxX - b.minX) * scale), Math.max(1.5, (b.maxZ - b.minZ) * scale));
    }

    // Traffic dots
    ctx.fillStyle = '#38bdf8';
    for (const tc of this.trafficCars) {
      ctx.beginPath();
      ctx.arc(toX(tc.x), toY(tc.z), 1.85, 0, Math.PI * 2);
      ctx.fill();
    }

    // Active mission beacon (pulsing ring)
    const target = this.getActiveTarget();
    if (target) {
      const pulseR = 4.2 + Math.sin(this.time * 6) * 1.4;
      const colorHex = '#' + target.color.toString(16).padStart(6, '0');
      ctx.strokeStyle = colorHex;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toX(target.x), toY(target.z), pulseR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = colorHex;
      ctx.beginPath();
      ctx.arc(toX(target.x), toY(target.z), 2.3, 0, Math.PI * 2);
      ctx.fill();
    }

    // Player heading triangle
    const px = toX(this.carPos.x);
    const py = toY(this.carPos.z);
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-this.carHeading);
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -6.5);
    ctx.lineTo(4.5, 4.8);
    ctx.lineTo(-4.5, 4.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Compact district pill label at bottom
    const dist = this.getCurrentDistrict();
    ctx.fillStyle = 'rgba(15,23,42,0.75)';
    ctx.fillRect(4, s - 20, s - 8, 16);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 9.5px "Inter", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(dist, half, s - 11.5);
  }

  public start(): void {
    this.running = true;
    this.paused = false;
    this.completed = false;
    this.result = null;
    this.elapsedMs = 0;
    this.totalScore = 0;
    this.totalDriftPts = 0;
    this.driftChain = 0;
    this.driftChainTimer = 0;
    this.totalJumps = 0;
    this.nitro = 65;

    this.completedMissions = [false, false, false, false];
    this.deliveryIndex = 0;
    this.deliveryTimeLeft = DELIVERY_TIME_LIMIT;
    this.stuntAirtime = 0;
    this.driftMissionPts = 0;
    this.blitzCleared = 0;
    this.blitzRings.forEach((r) => { r.passed = false; });

    this.resetCar(false);
    this.selectMission(1, false);
    this.pushHud();
    this.ctx.onNotify('Welcome to Drift City! Keys 1–4 switch Side Missions. Space drifts, Shift boosts!', 'info');
  }

  public restart(): void {
    this.start();
  }

  public pause(): void {
    this.paused = true;
    this.keys.clear();
    this.touchDrift = false;
    this.touchNitro = false;
  }

  public resume(): void {
    this.paused = false;
  }

  public triggerAction(action: string): void {
    if (!this.running || this.paused) return;
    if (action === 'nitro') {
      if (this.nitro > 8) {
        this.touchNitro = true;
        setTimeout(() => { this.touchNitro = false; }, 900);
        this.ctx.audio.playDash();
      } else {
        this.ctx.onNotify('Drift with Space to charge Nitro!', 'warn');
      }
    } else if (action === 'drift') {
      this.touchDrift = true;
      setTimeout(() => { this.touchDrift = false; }, 800);
    } else if (action === 'reset') {
      this.resetCar(true);
    } else if (action === 'mission:1') {
      this.selectMission(1, true);
    } else if (action === 'mission:2') {
      this.selectMission(2, true);
    } else if (action === 'mission:3') {
      this.selectMission(3, true);
    } else if (action === 'mission:4') {
      this.selectMission(4, true);
    } else if (action === 'vehicle:gtr') {
      this.setVehicle('gtr', true);
    } else if (action === 'vehicle:hyper') {
      this.setVehicle('hyper', true);
    } else if (action === 'vehicle:suv') {
      this.setVehicle('suv', true);
    } else if (action === 'vehicle:muscle') {
      this.setVehicle('muscle', true);
    } else if (action === 'vehicle:next') {
      this.cycleVehicle();
    }
  }

  private cycleVehicle(): void {
    const idx = VEHICLE_ORDER.indexOf(this.currentVehicle);
    const next = VEHICLE_ORDER[(idx + 1) % VEHICLE_ORDER.length];
    this.setVehicle(next, true);
  }

  private setVehicle(id: VehicleId, notify: boolean): void {
    if (this.currentVehicle === id && notify) return;
    this.currentVehicle = id;
    this.rebuildCarMesh();
    if (notify) {
      const spec = VEHICLE_SPECS[id];
      this.ctx.audio.playPortal();
      this.emitBurst(this.carPos.clone().add(new THREE.Vector3(0, 1.0, 0)), 14, spec.bodyColor, 9, 10);
      this.ctx.onNotify(`Switched to ${spec.name}!`, 'success');
    }
  }

  private selectMission(m: MissionId, notify: boolean): void {
    this.activeMission = m;
    if (m === 1 && !this.completedMissions[0]) {
      this.deliveryIndex = 0;
      this.deliveryTimeLeft = DELIVERY_TIME_LIMIT;
    } else if (m === 4 && !this.completedMissions[3]) {
      this.blitzCleared = 0;
      this.blitzRings.forEach((r) => { r.passed = false; });
    }
    this.refreshMissionVisuals();
    if (notify) {
      this.ctx.audio.playSwitch();
      const labels: Record<MissionId, string> = {
        1: 'M1 Express Delivery: Hit 4 golden stops in 45s!',
        2: 'M2 Stunt Jump: Rack up 2.5s airtime off ramps!',
        3: 'M3 Drift Fever: Slide with Space for 400 drift pts!',
        4: 'M4 Ring Blitz: Dash through 5 glowing arches!',
      };
      this.ctx.onNotify(labels[m], 'info');
    }
  }

  private getCompletedCount(): number {
    return this.completedMissions.filter(Boolean).length;
  }

  private completeMission(m: MissionId, label: string): void {
    const idx = m - 1;
    if (this.completedMissions[idx]) return;
    this.completedMissions[idx] = true;
    this.totalScore += 400;
    this.nitro = Math.min(100, this.nitro + 40);
    this.ctx.audio.playClear(this.getCompletedCount());
    this.emitBurst(this.carPos.clone().add(new THREE.Vector3(0, 2.2, 0)), 20, 0xfde047, 14, 10);
    this.ctx.onNotify(`${label} Complete! +400 pts (${this.getCompletedCount()}/${TOTAL_MISSIONS})`, 'success');

    if (this.getCompletedCount() >= TOTAL_MISSIONS && !this.completed) {
      this.finishAllMissions();
      return;
    }

    // Auto-advance to the next incomplete mission
    for (const nextId of [1, 2, 3, 4] as MissionId[]) {
      if (!this.completedMissions[nextId - 1]) {
        this.selectMission(nextId, false);
        break;
      }
    }
    this.refreshMissionVisuals();
  }

  private resetCar(notify: boolean): void {
    this.carPos.set(0, 0, 26);
    this.carVel.set(0, 0, 0);
    this.carHeading = 0; // Facing -Z (North)
    this.steerVisual = 0;
    this.bodyPitch = 0;
    this.bodyRoll = 0;
    this.bodySquash = 0;
    this.grounded = true;
    this.airTime = 0;
    this.orbitYawOffset = 0;
    this.orbitPitchOffset = 0;
    this.carRoot.position.copy(this.carPos);
    this.carRoot.rotation.y = this.carHeading;
    if (notify) {
      this.ctx.audio.playPortal();
      this.ctx.onNotify('Car reset onto Center Boulevard.', 'info');
    }
  }

  // ---------- Event Handlers ----------
  private onKeyDown = (e: KeyboardEvent): void => {
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }
    this.keys.add(code);
    if (!this.running || this.paused) return;
    if (code === 'KeyR') {
      this.resetCar(true);
    } else if (code === 'Digit1') {
      this.selectMission(1, true);
    } else if (code === 'Digit2') {
      this.selectMission(2, true);
    } else if (code === 'Digit3') {
      this.selectMission(3, true);
    } else if (code === 'Digit4') {
      this.selectMission(4, true);
    } else if (code === 'KeyV') {
      this.cycleVehicle();
    }
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    this.dragActive = true;
    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragActive || this.paused) return;
    const dx = e.clientX - this.lastDragX;
    const dy = e.clientY - this.lastDragY;
    this.lastDragX = e.clientX;
    this.lastDragY = e.clientY;
    const sens = (this.ctx.getSettings().cameraSensitivity || 1) * 0.0055;
    this.orbitYawOffset = THREE.MathUtils.clamp(this.orbitYawOffset - dx * sens, -1.65, 1.65);
    this.orbitPitchOffset = THREE.MathUtils.clamp(this.orbitPitchOffset + dy * sens * 0.6, -0.18, 0.55);
  };

  private onPointerUp = (): void => {
    this.dragActive = false;
  };

  // ---------- Procedural Canvas Textures ----------
  private makeWindowTexture(baseHex: string, trimHex: string, glassHex: string, cols: number, rows: number): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const g = c.getContext('2d')!;

    g.fillStyle = baseHex;
    g.fillRect(0, 0, 256, 512);

    const grad = g.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, 'rgba(255,255,255,0.22)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.0)');
    grad.addColorStop(1, 'rgba(15,23,42,0.12)');
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 512);

    g.fillStyle = trimHex;
    g.fillRect(0, 0, 256, 18);
    g.fillRect(0, 484, 256, 28);
    for (let y = 64; y < 460; y += 96) {
      g.fillRect(0, y, 256, 6);
    }

    const padX = 16;
    const padY = 26;
    const cellW = (256 - padX * 2) / cols;
    const cellH = (456 - padY) / rows;
    for (let r = 0; r < rows; r++) {
      for (let col = 0; col < cols; col++) {
        const wx = padX + col * cellW + cellW * 0.16;
        const wy = padY + r * cellH + cellH * 0.2;
        const ww = cellW * 0.68;
        const wh = cellH * 0.58;
        g.fillStyle = glassHex;
        g.fillRect(wx, wy, ww, wh);
        g.fillStyle = 'rgba(255,255,255,0.34)';
        g.beginPath();
        g.moveTo(wx, wy);
        g.lineTo(wx + ww * 0.65, wy);
        g.lineTo(wx, wy + wh * 0.72);
        g.closePath();
        g.fill();
        g.strokeStyle = 'rgba(255,255,255,0.55)';
        g.lineWidth = 2;
        g.strokeRect(wx, wy, ww, wh);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    this.texturesToDispose.push(tex);
    return tex;
  }

  private makeOceanTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const g = c.getContext('2d')!;
    g.fillStyle = '#0ea5c6';
    g.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 110; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const w = 36 + Math.random() * 88;
      const h = 4 + Math.random() * 8;
      g.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(103,232,249,0.26)';
      g.beginPath();
      g.ellipse(x, y, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
      g.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(16, 16);
    this.texturesToDispose.push(tex);
    return tex;
  }

  private makeRampTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const g = c.getContext('2d')!;
    g.fillStyle = '#0f172a';
    g.fillRect(0, 0, 256, 256);

    g.fillStyle = '#fbbf24';
    g.fillRect(0, 0, 20, 256);
    g.fillRect(236, 0, 20, 256);

    g.strokeStyle = '#22d3ee';
    g.lineWidth = 20;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    for (let y = 50; y <= 230; y += 84) {
      g.beginPath();
      g.moveTo(56, y + 36);
      g.lineTo(128, y - 16);
      g.lineTo(200, y + 36);
      g.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    this.texturesToDispose.push(tex);
    return tex;
  }

  // ---------- Scene Builders ----------
  private buildLights(): void {
    const hemi = new THREE.HemisphereLight(0xaee6ff, 0xf2d194, 0.95);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfff5e0, 2.05);
    sun.position.set(85, 128, 70);
    sun.castShadow = true;
    const quality = this.ctx.getSettings().graphicsQuality;
    const mapSize = quality === 'low' ? 1024 : 2048;
    sun.shadow.mapSize.set(mapSize, mapSize);
    sun.shadow.camera.near = 20;
    sun.shadow.camera.far = 360;
    const d = 128;
    sun.shadow.camera.left = -d;
    sun.shadow.camera.right = d;
    sun.shadow.camera.top = d;
    sun.shadow.camera.bottom = -d;
    sun.shadow.bias = -0.0005;
    this.scene.add(sun);

    const rim = new THREE.DirectionalLight(0xffbe85, 0.85);
    rim.position.set(-95, 42, -85);
    this.scene.add(rim);

    const cyanFill = new THREE.DirectionalLight(0x38bdf8, 0.35);
    cyanFill.position.set(0, 35, -110);
    this.scene.add(cyanFill);
  }

  /** Giant low golden sunset sun disc + fluffy layered sky clouds */
  private buildSunsetSkyProps(): void {
    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(46, 36),
      new THREE.MeshBasicMaterial({ color: 0xffcf7a, fog: false })
    );
    sunDisc.position.set(-165, 62, -310);
    sunDisc.lookAt(0, 0, 0);
    this.scene.add(sunDisc);

    const halo = new THREE.Mesh(
      new THREE.CircleGeometry(66, 36),
      new THREE.MeshBasicMaterial({ color: 0xff8c69, transparent: true, opacity: 0.28, fog: false })
    );
    halo.position.set(-168, 62, -314);
    halo.lookAt(0, 0, 0);
    this.scene.add(halo);

    const cloudMat = new THREE.MeshBasicMaterial({ color: 0xfff7f2, transparent: true, opacity: 0.88, fog: false });
    const warmCloudMat = new THREE.MeshBasicMaterial({ color: 0xffe2cc, transparent: true, opacity: 0.78, fog: false });
    for (let i = 0; i < 12; i++) {
      const cg = new THREE.Group();
      const baseX = (Math.random() - 0.5) * 420;
      const baseY = 74 + Math.random() * 42;
      const baseZ = (Math.random() - 0.5) * 420;
      const puffCount = 3 + (i % 3);
      for (let p = 0; p < puffCount; p++) {
        const rx = 12 + Math.random() * 14;
        const puff = new THREE.Mesh(
          new THREE.SphereGeometry(rx * 0.55, 10, 8),
          i % 2 === 0 ? cloudMat : warmCloudMat
        );
        puff.scale.set(1.5, 0.55, 1.0);
        puff.position.set((p - puffCount * 0.5) * 11, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 8);
        cg.add(puff);
      }
      cg.position.set(baseX, baseY, baseZ);
      this.scene.add(cg);
      this.clouds.push({ group: cg, baseX, speed: 2.2 + Math.random() * 2.5 });
    }
  }

  /** Pastel coastal beach umbrellas along the golden sandy perimeter */
  private buildBeachUmbrellas(): void {
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 });
    const umbColors = [0xff6b8b, 0x22d3ee, 0xfbbf24, 0xa78bfa, 0x34d399];
    const umbMats = umbColors.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.6 }));

    let idx = 0;
    for (let i = -132; i <= 132; i += 44) {
      for (const side of [
        { x: i, z: -162 },
        { x: i, z: 162 },
        { x: -162, z: i },
        { x: 162, z: i },
      ]) {
        if (Math.abs(side.x) < 18 && side.z > 150) continue; // clear south bridge
        if (Math.abs(side.z) < 18 && side.x > 150) continue; // clear east bridge
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.8, 6), poleMat);
        pole.position.set(side.x, 1.4, side.z);
        this.scene.add(pole);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(2.3, 0.85, 8), umbMats[idx % umbMats.length]);
        cap.position.set(side.x, 2.75, side.z);
        cap.castShadow = true;
        this.scene.add(cap);
        idx++;
      }
    }
  }

  private buildSkidPool(): void {
    this.skidGeo = new THREE.PlaneGeometry(0.42, 1.15);
    this.skidGeo.rotateX(-Math.PI / 2);
    this.skidMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    });
    for (let i = 0; i < 120; i++) {
      const m = new THREE.Mesh(this.skidGeo, this.skidMat);
      m.visible = false;
      this.scene.add(m);
      this.skidPool.push(m);
    }
  }

  /** GTA-6-style sunset-tinted coastal causeway bridges (South Sunset Causeway + East Marina Bridge) */
  private buildCoastalCauseway(): void {
    const boardwalkTex = createBoardwalkTexture();
    boardwalkTex.wrapS = boardwalkTex.wrapT = THREE.RepeatWrapping;
    boardwalkTex.repeat.set(3, 3);
    this.texturesToDispose.push(boardwalkTex);
    const pierDeckMat = new THREE.MeshStandardMaterial({ map: boardwalkTex, roughness: 0.78 });
    const bridgeDeckMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.72 });
    const roadTex = createAsphaltTexture();
    roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping;
    roadTex.repeat.set(1, 3);
    this.texturesToDispose.push(roadTex);
    const roadMat = new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.85 });
    const neonCoral = new THREE.MeshStandardMaterial({ color: 0xff6b8b, emissive: 0xff4d6d, emissiveIntensity: 0.95 });
    const neonCyan = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.95 });
    const archWhite = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.25 });

    const addBridge = (cx: number, cz: number, length: number, horiz: boolean) => {
      const g = new THREE.Group();
      g.position.set(cx, 0, cz);
      if (horiz) g.rotation.y = Math.PI / 2;

      const deck = new THREE.Mesh(new THREE.BoxGeometry(22, 1.0, length), bridgeDeckMat);
      deck.position.set(0, -0.45, 0);
      deck.receiveShadow = true;
      g.add(deck);

      const road = new THREE.Mesh(new THREE.PlaneGeometry(16, length), roadMat);
      road.rotation.x = -Math.PI / 2;
      road.position.set(0, 0.03, 0);
      road.receiveShadow = true;
      g.add(road);

      for (const s of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.2, length), archWhite);
        rail.position.set(s * 10.6, 0.6, 0);
        g.add(rail);

        const strip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.35, length - 2), s < 0 ? neonCyan : neonCoral);
        strip.position.set(s * 10.6, 1.32, 0);
        g.add(strip);

        const arch = new THREE.Mesh(new THREE.TorusGeometry(14, 0.65, 8, 24, Math.PI), archWhite);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(s * 10.6, 0.2, 0);
        g.add(arch);
      }
      this.scene.add(g);
    };

    // South Sunset Causeway (z = 156..206)
    addBridge(0, 181, 52, false);
    const southPier = new THREE.Mesh(new THREE.BoxGeometry(38, 1.1, 20), pierDeckMat);
    southPier.position.set(0, -0.5, 214);
    southPier.receiveShadow = true;
    this.scene.add(southPier);

    // East Marina Highway Bridge (x = 156..206)
    addBridge(181, 0, 52, true);
    const eastPier = new THREE.Mesh(new THREE.BoxGeometry(20, 1.1, 38), pierDeckMat);
    eastPier.position.set(214, -0.5, 0);
    eastPier.receiveShadow = true;
    this.scene.add(eastPier);
  }

  private buildIslandAndRoads(): void {
    const oceanTex = this.makeOceanTexture();
    const oceanGeo = new THREE.PlaneGeometry(1200, 1200);
    this.oceanMat = new THREE.MeshStandardMaterial({
      map: oceanTex,
      color: 0x06b6d4,
      emissive: 0x0284c7,
      emissiveIntensity: 0.16,
      roughness: 0.22,
      metalness: 0.15,
    });
    this.oceanMesh = new THREE.Mesh(oceanGeo, this.oceanMat);
    this.oceanMesh.rotation.x = -Math.PI / 2;
    this.oceanMesh.position.y = -1.2;
    this.scene.add(this.oceanMesh);

    const beachGeo = new THREE.BoxGeometry(ISLAND_HALF * 2 + 28, 1.35, ISLAND_HALF * 2 + 28);
    const sandTex = createSandTexture();
    sandTex.wrapS = sandTex.wrapT = THREE.RepeatWrapping;
    sandTex.repeat.set(16, 16);
    this.texturesToDispose.push(sandTex);
    const beachMat = new THREE.MeshStandardMaterial({ map: sandTex, color: 0xffe4b5, roughness: 0.92, metalness: 0.0 });
    const beach = new THREE.Mesh(beachGeo, beachMat);
    beach.position.y = -0.9;
    beach.receiveShadow = true;
    this.scene.add(beach);

    const foamGeo = new THREE.BoxGeometry(ISLAND_HALF * 2 + 34, 0.18, ISLAND_HALF * 2 + 34);
    const foamMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.6 });
    const foam = new THREE.Mesh(foamGeo, foamMat);
    foam.position.y = -1.12;
    this.scene.add(foam);

    const deckGeo = new THREE.BoxGeometry(CITY_HALF * 2 + 8, 1.0, CITY_HALF * 2 + 8);
    const deckMat = new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.85, metalness: 0.04 });
    const deck = new THREE.Mesh(deckGeo, deckMat);
    deck.position.y = -0.5;
    deck.receiveShadow = true;
    this.scene.add(deck);

    const curbMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.6 });
    const curbEdgeGeoH = new THREE.BoxGeometry(CITY_HALF * 2 + 10, 0.28, 1.2);
    const curbEdgeGeoV = new THREE.BoxGeometry(1.2, 0.28, CITY_HALF * 2 + 10);
    for (const s of [-1, 1]) {
      const ch = new THREE.Mesh(curbEdgeGeoH, curbMat);
      ch.position.set(0, 0.04, s * (CITY_HALF + 4));
      this.scene.add(ch);
      const cv = new THREE.Mesh(curbEdgeGeoV, curbMat);
      cv.position.set(s * (CITY_HALF + 4), 0.04, 0);
      this.scene.add(cv);
    }

    const asphaltTex = createAsphaltTexture();
    asphaltTex.wrapS = asphaltTex.wrapT = THREE.RepeatWrapping;
    asphaltTex.repeat.set(4, 4);
    this.texturesToDispose.push(asphaltTex);
    const asphaltMat = new THREE.MeshStandardMaterial({ map: asphaltTex, roughness: 0.85, metalness: 0.08 });
    const dashMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });

    const addRoad = (x: number, z: number, w: number, l: number, horiz: boolean) => {
      const rGeo = new THREE.PlaneGeometry(w, l);
      const rMesh = new THREE.Mesh(rGeo, asphaltMat);
      rMesh.rotation.x = -Math.PI / 2;
      rMesh.position.set(x, 0.02, z);
      rMesh.receiveShadow = true;
      this.scene.add(rMesh);

      const sideOffset = (horiz ? l : w) * 0.5 - 0.35;
      if (horiz) {
        for (const s of [-1, 1]) {
          const strip = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.45), yellowLineMat);
          strip.rotation.x = -Math.PI / 2;
          strip.position.set(x, 0.03, z + s * sideOffset);
          this.scene.add(strip);
        }
        for (let dx = -w / 2 + 4; dx < w / 2 - 4; dx += 8) {
          const dash = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 0.34), dashMat);
          dash.rotation.x = -Math.PI / 2;
          dash.position.set(x + dx, 0.032, z);
          this.scene.add(dash);
        }
      } else {
        for (const s of [-1, 1]) {
          const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.45, l), yellowLineMat);
          strip.rotation.x = -Math.PI / 2;
          strip.position.set(x + s * sideOffset, 0.03, z);
          this.scene.add(strip);
        }
        for (let dz = -l / 2 + 4; dz < l / 2 - 4; dz += 8) {
          const dash = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 3.6), dashMat);
          dash.rotation.x = -Math.PI / 2;
          dash.position.set(x, 0.032, z + dz);
          this.scene.add(dash);
        }
      }
    };

    // Extended Central Cross Boulevards
    addRoad(0, 0, 20, 286, false);
    addRoad(0, 0, 286, 20, true);
    // Inner Boulevard Loop (±74)
    addRoad(0, -74, 170, 22, true);
    addRoad(0, 74, 170, 22, true);
    addRoad(-74, 0, 22, 170, false);
    addRoad(74, 0, 22, 170, false);
    // Outer Coastal Highway Ring Boulevard (±130)
    addRoad(0, -130, 284, 24, true);
    addRoad(0, 130, 284, 24, true);
    addRoad(-130, 0, 24, 284, false);
    addRoad(130, 0, 24, 284, false);

    // Painted crosswalk stripes near central intersection
    for (const s of [-1, 1]) {
      for (let i = -7; i <= 7; i += 2.8) {
        const cwH = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 3.2), dashMat);
        cwH.rotation.x = -Math.PI / 2;
        cwH.position.set(i, 0.035, s * 12.2);
        this.scene.add(cwH);

        const cwV = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 1.4), dashMat);
        cwV.rotation.x = -Math.PI / 2;
        cwV.position.set(s * 12.2, 0.035, i);
        this.scene.add(cwV);
      }
    }
  }

  private buildParkPlazas(): void {
    const grassMat = new THREE.MeshStandardMaterial({ color: 0x34d399, roughness: 0.9 });
    const stoneMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.7 });
    const poolMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      roughness: 0.15,
    });

    const parkOffsets = [
      { x: -24, z: -24 },
      { x: 24, z: -24 },
      { x: -24, z: 24 },
      { x: 24, z: 24 },
    ];

    for (const p of parkOffsets) {
      const lawn = new THREE.Mesh(new THREE.BoxGeometry(22, 0.16, 22), grassMat);
      lawn.position.set(p.x, 0.08, p.z);
      lawn.receiveShadow = true;
      this.scene.add(lawn);

      const border = new THREE.Mesh(new THREE.BoxGeometry(23.2, 0.1, 23.2), stoneMat);
      border.position.set(p.x, 0.05, p.z);
      this.scene.add(border);

      const basin = new THREE.Mesh(new THREE.CylinderGeometry(3.2, 3.6, 0.65, 16), stoneMat);
      basin.position.set(p.x, 0.4, p.z);
      basin.castShadow = true;
      this.scene.add(basin);

      const water = new THREE.Mesh(new THREE.CylinderGeometry(2.65, 2.65, 0.18, 16), poolMat);
      water.position.set(p.x, 0.68, p.z);
      this.scene.add(water);
    }
  }

  private buildBuildings(): void {
    const palettes = [
      { base: '#ff8fa3', trim: '#fff1f2', glass: '#38bdf8', crown: 0xffc2d1 },
      { base: '#6ee7b7', trim: '#ecfdf5', glass: '#0284c7', crown: 0xa7f3d0 },
      { base: '#fef3c7', trim: '#ffffff', glass: '#0ea5e9', crown: 0xfde68a },
      { base: '#7dd3fc', trim: '#e0f2fe', glass: '#0369a1', crown: 0xbae6fd },
      { base: '#fdba74', trim: '#fff7ed', glass: '#0284c7', crown: 0xfed7aa },
      { base: '#c4b5fd', trim: '#f5f3ff', glass: '#38bdf8', crown: 0xddd6fe },
    ];

    const texMats = palettes.map((pal) => {
      const tex = createSkyscraperTexture(pal.base, pal.trim);
      this.texturesToDispose.push(tex);
      return {
        mat: new THREE.MeshStandardMaterial({ map: tex, roughness: 0.36, metalness: 0.28 }),
        crownMat: new THREE.MeshStandardMaterial({ color: pal.crown, roughness: 0.35, metalness: 0.2 }),
      };
    });

    const accentStripMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x67e8f9,
      emissiveIntensity: 0.42,
      roughness: 0.25,
    });
    const coralNeonMat = new THREE.MeshStandardMaterial({
      color: 0xff8fa3,
      emissive: 0xff4d6d,
      emissiveIntensity: 0.52,
      roughness: 0.25,
    });
    const acMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.65 });
    const helipadMat = new THREE.MeshBasicMaterial({ color: 0xfde047 });

    // 40 varied pastel Art-Deco & glass skyscraper buildings (inner quadrants + outer highway ring blocks)
    const specs: { x: number; z: number; w: number; d: number; h: number; pal: number; deco?: boolean; helipad?: boolean }[] = [
      // Inner NW
      { x: -49, z: -49, w: 14, d: 14, h: 34, pal: 0, deco: true, helipad: true },
      { x: -29, z: -49, w: 13, d: 12, h: 22, pal: 2 },
      { x: -49, z: -29, w: 12, d: 13, h: 26, pal: 3, deco: true },
      { x: -48, z: -13, w: 10, d: 7, h: 12, pal: 1 },
      { x: -16, z: -51, w: 9, d: 10, h: 16, pal: 4 },
      { x: -37, z: -37, w: 8, d: 8, h: 18, pal: 5 },
      // Inner NE
      { x: 49, z: -49, w: 14, d: 14, h: 42, pal: 3, deco: true, helipad: true },
      { x: 29, z: -49, w: 13, d: 12, h: 24, pal: 0 },
      { x: 49, z: -29, w: 12, d: 13, h: 30, pal: 1, deco: true },
      { x: 48, z: -13, w: 10, d: 7, h: 11, pal: 2 },
      { x: 16, z: -51, w: 9, d: 10, h: 19, pal: 5 },
      { x: 37, z: -37, w: 8, d: 8, h: 15, pal: 4 },
      // Inner SW
      { x: -49, z: 49, w: 14, d: 14, h: 32, pal: 1, deco: true },
      { x: -29, z: 49, w: 13, d: 12, h: 20, pal: 4 },
      { x: -49, z: 29, w: 12, d: 13, h: 25, pal: 0, deco: true },
      { x: -48, z: 13, w: 10, d: 7, h: 11, pal: 3 },
      { x: -16, z: 51, w: 9, d: 10, h: 15, pal: 2 },
      { x: -37, z: 37, w: 8, d: 8, h: 17, pal: 3 },
      // Inner SE
      { x: 49, z: 49, w: 14, d: 14, h: 38, pal: 2, deco: true, helipad: true },
      { x: 29, z: 49, w: 13, d: 12, h: 23, pal: 5 },
      { x: 49, z: 29, w: 12, d: 13, h: 27, pal: 4, deco: true },
      { x: 48, z: 13, w: 10, d: 7, h: 12, pal: 0 },
      { x: 16, z: 51, w: 9, d: 10, h: 18, pal: 1 },
      { x: 37, z: 37, w: 8, d: 8, h: 16, pal: 0 },

      // Outer North Skyline Strip (between z = -85 and z = -118)
      { x: -102, z: -102, w: 18, d: 16, h: 36, pal: 3, deco: true },
      { x: -56, z: -102, w: 16, d: 14, h: 28, pal: 0, deco: true },
      { x: -26, z: -102, w: 14, d: 14, h: 22, pal: 2 },
      { x: 26, z: -102, w: 15, d: 14, h: 32, pal: 5, deco: true },
      { x: 58, z: -102, w: 16, d: 14, h: 40, pal: 3, deco: true, helipad: true },
      { x: 102, z: -102, w: 18, d: 16, h: 30, pal: 1 },

      // Outer South Beachfront Hotels (between z = 85 and z = 118)
      { x: -102, z: 102, w: 18, d: 15, h: 24, pal: 4, deco: true },
      { x: -52, z: 102, w: 16, d: 14, h: 19, pal: 1 },
      { x: 52, z: 102, w: 16, d: 14, h: 26, pal: 0, deco: true },
      { x: 102, z: 102, w: 18, d: 15, h: 29, pal: 2 },

      // Outer West Sunset Palms Strip (between x = -118 and x = -85)
      { x: -102, z: -56, w: 15, d: 16, h: 27, pal: 5 },
      { x: -102, z: 56, w: 15, d: 16, h: 22, pal: 3, deco: true },
      { x: -102, z: -26, w: 14, d: 13, h: 18, pal: 0 },

      // Outer East Marina Towers (between x = 85 and x = 118)
      { x: 102, z: -56, w: 15, d: 16, h: 35, pal: 2, deco: true },
      { x: 102, z: 56, w: 15, d: 16, h: 28, pal: 1 },
      { x: 102, z: 26, w: 14, d: 13, h: 21, pal: 4 },
    ];

    for (const s of specs) {
      const pal = texMats[s.pal % texMats.length];
      const bMesh = new THREE.Mesh(new THREE.BoxGeometry(s.w, s.h, s.d), pal.mat);
      bMesh.position.set(s.x, s.h * 0.5, s.z);
      bMesh.castShadow = true;
      bMesh.receiveShadow = true;
      this.scene.add(bMesh);

      // Lobby awning collar
      const awning = new THREE.Mesh(new THREE.BoxGeometry(s.w + 1.2, 0.45, s.d + 1.2), pal.crownMat);
      awning.position.set(s.x, 3.6, s.z);
      this.scene.add(awning);

      // Roof cornice trim
      const trim = new THREE.Mesh(new THREE.BoxGeometry(s.w + 0.9, 0.9, s.d + 0.9), pal.crownMat);
      trim.position.set(s.x, s.h + 0.35, s.z);
      trim.castShadow = true;
      this.scene.add(trim);

      // Rooftop AC units
      const ac = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 1.4), acMat);
      ac.position.set(s.x + s.w * 0.22, s.h + 1.2, s.z + s.d * 0.22);
      this.scene.add(ac);

      if (s.deco) {
        const tier1 = new THREE.Mesh(new THREE.BoxGeometry(s.w * 0.68, 3.4, s.d * 0.68), pal.crownMat);
        tier1.position.set(s.x, s.h + 2.2, s.z);
        tier1.castShadow = true;
        this.scene.add(tier1);

        const glowBand = new THREE.Mesh(
          new THREE.BoxGeometry(s.w * 0.72, 0.48, s.d * 0.72),
          s.pal % 2 === 0 ? coralNeonMat : accentStripMat
        );
        glowBand.position.set(s.x, s.h + 3.85, s.z);
        this.scene.add(glowBand);

        const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.44, 5.2, 8), accentStripMat);
        spire.position.set(s.x, s.h + 6.4, s.z);
        this.scene.add(spire);
      }

      if (s.helipad && !s.deco) {
        const padRing = new THREE.Mesh(new THREE.RingGeometry(2.0, 2.5, 16), helipadMat);
        padRing.rotation.x = -Math.PI / 2;
        padRing.position.set(s.x, s.h + 0.85, s.z);
        this.scene.add(padRing);
      } else if (s.helipad && s.deco) {
        const padRing = new THREE.Mesh(new THREE.RingGeometry(1.5, 1.9, 16), helipadMat);
        padRing.rotation.x = -Math.PI / 2;
        padRing.position.set(s.x, s.h + 4.15, s.z);
        this.scene.add(padRing);
      }

      this.colliders.push({
        minX: s.x - s.w * 0.5,
        maxX: s.x + s.w * 0.5,
        minZ: s.z - s.d * 0.5,
        maxZ: s.z + s.d * 0.5,
        height: s.h,
      });
    }
  }

  private buildStuntRamps(): void {
    const rampTex = this.makeRampTexture();
    const rampTopMat = new THREE.MeshStandardMaterial({ map: rampTex, roughness: 0.45, metalness: 0.25 });
    const rampSideMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.5 });

    const defs: { x: number; z: number; rotY: number; width: number; length: number; height: number }[] = [
      { x: 0, z: -38, rotY: 0, width: 7.4, length: 12, height: 3.1 },
      { x: 74, z: -2, rotY: 0, width: 7.8, length: 12, height: 3.2 },
      { x: -74, z: 22, rotY: Math.PI, width: 7.8, length: 12, height: 3.2 },
      { x: 24, z: 74, rotY: -Math.PI / 2, width: 7.8, length: 12, height: 3.1 },
    ];

    for (const d of defs) {
      const slopeLen = Math.hypot(d.length, d.height);
      const slopeAng = Math.atan2(d.height, d.length);

      const group = new THREE.Group();
      group.position.set(d.x, 0, d.z);
      group.rotation.y = d.rotY;

      const deck = new THREE.Mesh(new THREE.BoxGeometry(d.width, 0.35, slopeLen), rampTopMat);
      deck.position.set(0, d.height * 0.5 - 0.08, 0);
      deck.rotation.x = slopeAng;
      deck.castShadow = true;
      deck.receiveShadow = true;
      group.add(deck);

      const support = new THREE.Mesh(new THREE.BoxGeometry(d.width - 0.2, d.height - 0.15, d.length * 0.36), rampSideMat);
      support.position.set(0, (d.height - 0.15) * 0.5, -d.length * 0.32);
      support.castShadow = true;
      group.add(support);

      this.scene.add(group);

      const dirX = -Math.sin(d.rotY);
      const dirZ = -Math.cos(d.rotY);
      const rightX = Math.cos(d.rotY);
      const rightZ = -Math.sin(d.rotY);

      this.ramps.push({ x: d.x, z: d.z, width: d.width, length: d.length, height: d.height, dirX, dirZ, rightX, rightZ });
    }
  }

  private buildPalmsAndProps(): void {
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x9c6b43, roughness: 0.9 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65 });
    const leafBrightMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.6 });
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4, metalness: 0.3 });
    const bulbMat = new THREE.MeshStandardMaterial({ color: 0xfff7ed, emissive: 0xfde047, emissiveIntensity: 1.2 });

    const addPalm = (x: number, z: number, scale = 1) => {
      const group = new THREE.Group();
      group.position.set(x, 0, z);
      const h = (5.8 + Math.random() * 2.4) * scale;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.18 * scale, 0.34 * scale, h, 7), trunkMat);
      trunk.position.y = h * 0.5;
      trunk.rotation.z = (Math.random() - 0.5) * 0.14;
      trunk.castShadow = true;
      group.add(trunk);

      const crown = new THREE.Group();
      crown.position.set(-Math.sin(trunk.rotation.z) * h * 0.5, h, 0);
      for (let i = 0; i < 6; i++) {
        const ang = (Math.PI * 2 * i) / 6;
        const frond = new THREE.Mesh(
          new THREE.BoxGeometry(0.65 * scale, 0.12 * scale, 3.1 * scale),
          i % 2 === 0 ? leafMat : leafBrightMat
        );
        frond.position.set(Math.sin(ang) * 1.35 * scale, -0.15 * scale, Math.cos(ang) * 1.35 * scale);
        frond.rotation.y = ang;
        frond.rotation.x = 0.42;
        frond.castShadow = true;
        crown.add(frond);
      }
      group.add(crown);
      this.scene.add(group);
      this.palms.push({
        crown,
        baseRotX: (Math.random() - 0.5) * 0.04,
        baseRotZ: (Math.random() - 0.5) * 0.04,
        phase: Math.random() * Math.PI * 2,
        speed: 1.2 + Math.random() * 0.6,
      });
    };

    // 64+ swaying palms lining the outer coastal highway beach boardwalk
    for (let i = -148; i <= 148; i += 24) {
      addPalm(i, -148, 1.1);
      addPalm(i, 148, 1.1);
      addPalm(-148, i, 1.1);
      addPalm(148, i, 1.1);
    }

    // Extra palms along the inner park plazas
    for (const px of [-31, -17, 17, 31]) {
      for (const pz of [-31, -17, 17, 31]) {
        if (Math.abs(px) === Math.abs(pz)) {
          addPalm(px, pz, 0.85);
        }
      }
    }

    // Streetlamps flanking both central avenues and outer highway
    for (const z of [-104, -60, -28, 28, 60, 104]) {
      for (const s of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 6.2, 6), poleMat);
        pole.position.set(s * 12.2, 3.1, z);
        pole.castShadow = true;
        this.scene.add(pole);

        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.14, 0.14), poleMat);
        arm.position.set(s * 11.5, 6.1, z);
        this.scene.add(arm);

        const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.22, 0.35), bulbMat);
        bulb.position.set(s * 10.9, 5.95, z);
        this.scene.add(bulb);
      }
    }
  }

  private buildCoastalArchways(): void {
    const colors = [0x22d3ee, 0xf472b6, 0xfbbf24, 0x34d399];
    const placements = [
      { x: 0, z: -58, rotY: 0, c: colors[0] },
      { x: 0, z: 58, rotY: 0, c: colors[1] },
      { x: -58, z: 0, rotY: Math.PI / 2, c: colors[2] },
      { x: 58, z: 0, rotY: Math.PI / 2, c: colors[3] },
      // Extra outer coastal highway archways
      { x: 0, z: -130, rotY: Math.PI / 2, c: colors[1] },
      { x: 0, z: 130, rotY: Math.PI / 2, c: colors[0] },
      { x: -130, z: 0, rotY: 0, c: colors[3] },
      { x: 130, z: 0, rotY: 0, c: colors[2] },
    ];
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.2 });

    for (const p of placements) {
      const g = new THREE.Group();
      g.position.set(p.x, 0, p.z);
      g.rotation.y = p.rotY;

      const glowMat = new THREE.MeshStandardMaterial({ color: p.c, emissive: p.c, emissiveIntensity: 0.9, roughness: 0.2 });
      this.archMats.push(glowMat);

      for (const s of [-1, 1]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(1.2, 10.5, 1.2), bodyMat);
        leg.position.set(s * 11.2, 5.25, 0);
        leg.castShadow = true;
        g.add(leg);

        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.42, 9.6, 1.35), glowMat);
        stripe.position.set(s * 11.2, 5.2, 0);
        g.add(stripe);
      }

      const crossbar = new THREE.Mesh(new THREE.BoxGeometry(24, 1.35, 1.4), bodyMat);
      crossbar.position.set(0, 10.5, 0);
      crossbar.castShadow = true;
      g.add(crossbar);

      const neonBar = new THREE.Mesh(new THREE.BoxGeometry(21, 0.45, 1.55), glowMat);
      neonBar.position.set(0, 10.5, 0);
      g.add(neonBar);

      this.scene.add(g);
    }
  }

  /** 5 glowing coastal speed arches for M4 — Ring Blitz */
  private buildBlitzRings(): void {
    const coords = [
      { x: 0, z: -74, rotY: Math.PI / 2 },
      { x: 74, z: -40, rotY: 0 },
      { x: 74, z: 42, rotY: 0 },
      { x: -34, z: 74, rotY: Math.PI / 2 },
      { x: -74, z: -26, rotY: 0 },
    ];

    coords.forEach((c, idx) => {
      const group = new THREE.Group();
      group.position.set(c.x, 0, c.z);
      group.rotation.y = c.rotY;

      const pillarMats: THREE.MeshStandardMaterial[] = [];
      for (const s of [-1, 1]) {
        const pm = new THREE.MeshStandardMaterial({
          color: 0xa78bfa,
          emissive: 0x7c3aed,
          emissiveIntensity: 0.7,
          roughness: 0.25,
        });
        pillarMats.push(pm);
        const pylon = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.65, 7.0, 10), pm);
        pylon.position.set(s * 6.4, 3.5, 0);
        group.add(pylon);
      }

      const ringMat = new THREE.MeshStandardMaterial({
        color: 0xc4b5fd,
        emissive: 0x8b5cf6,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.28, 10, 28), ringMat);
      ring.position.set(0, 4.8, 0);
      group.add(ring);

      this.scene.add(group);
      this.blitzRings.push({
        index: idx,
        x: c.x,
        z: c.z,
        rotY: c.rotY,
        group,
        ring,
        ringMat,
        pillarMats,
        passed: false,
      });
    });
  }

  /** Tall translucent skyward waypoint beam over the active mission marker */
  private buildWaypointBeam(): void {
    this.waypointBeamMat = new THREE.MeshBasicMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.28,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 4.4, 62, 16, 1, true), this.waypointBeamMat);
    beam.position.set(0, 31, 0);
    this.waypointGroup.add(beam);

    this.waypointRingMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xfacc15,
      emissiveIntensity: 1.35,
      roughness: 0.2,
    });
    this.waypointRing = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.34, 10, 28), this.waypointRingMat);
    this.waypointRing.rotation.x = Math.PI / 2;
    this.waypointRing.position.set(0, 0.38, 0);
    this.waypointGroup.add(this.waypointRing);

    this.scene.add(this.waypointGroup);
  }

  private getActiveTarget(): { x: number; z: number; color: number } | null {
    if (this.activeMission === 1 && !this.completedMissions[0]) {
      const stop = this.deliveryStops[this.deliveryIndex];
      if (stop) return { x: stop.x, z: stop.z, color: 0xfde047 };
    }
    if (this.activeMission === 2 && !this.completedMissions[1]) {
      // Point toward the nearest stunt ramp!
      let best = this.ramps[0];
      let bestDist = Infinity;
      for (const r of this.ramps) {
        const d = Math.hypot(r.x - this.carPos.x, r.z - this.carPos.z);
        if (d < bestDist) {
          bestDist = d;
          best = r;
        }
      }
      if (best) return { x: best.x, z: best.z, color: 0x22d3ee };
    }
    if (this.activeMission === 4 && !this.completedMissions[3]) {
      const nextRing = this.blitzRings.find((r) => !r.passed);
      if (nextRing) return { x: nextRing.x, z: nextRing.z, color: 0xa78bfa };
    }
    return null;
  }

  private refreshMissionVisuals(): void {
    const target = this.getActiveTarget();
    if (target) {
      this.waypointGroup.visible = true;
      this.waypointGroup.position.set(target.x, 0, target.z);
      this.waypointBeamMat.color.setHex(target.color);
      this.waypointRingMat.color.setHex(target.color);
      this.waypointRingMat.emissive.setHex(target.color);
    } else {
      this.waypointGroup.visible = false;
    }

    const showBlitz = this.activeMission === 4 && !this.completedMissions[3];
    for (const r of this.blitzRings) {
      r.group.visible = showBlitz || this.completedMissions[3];
      if (r.passed) {
        r.ringMat.color.setHex(0x34d399);
        r.ringMat.emissive.setHex(0x10b981);
        r.ringMat.emissiveIntensity = 0.5;
        r.pillarMats.forEach((m) => {
          m.color.setHex(0x34d399);
          m.emissive.setHex(0x10b981);
        });
      } else {
        r.ringMat.color.setHex(showBlitz ? 0xc4b5fd : 0x64748b);
        r.ringMat.emissive.setHex(showBlitz ? 0x8b5cf6 : 0x334155);
        r.ringMat.emissiveIntensity = showBlitz ? 1.2 : 0.25;
        r.pillarMats.forEach((m) => {
          m.color.setHex(showBlitz ? 0xa78bfa : 0x64748b);
          m.emissive.setHex(showBlitz ? 0x7c3aed : 0x334155);
        });
      }
    }
  }

  /** 12 colorful ambient coastal cruisers driving smoothly across inner & outer highway loops */
  private buildTraffic(): void {
    const colors = [0x38bdf8, 0xfbbf24, 0x34d399, 0xf472b6, 0xfb923c, 0xa78bfa, 0xffffff, 0x2dd4bf, 0xef4444, 0x60a5fa, 0x4ade80, 0xfacc15];
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.12, metalness: 0.8 });
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
    const hlMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef9c3, emissiveIntensity: 1.2 });
    const tlMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.9 });

    const configs: { axis: TrafficCar['axis']; t: number; speed: number; dir: number; laneOffset: number }[] = [
      // Inner loop (±74)
      { axis: 'loopCW', t: 0.08, speed: 15, dir: 1, laneOffset: 4.5 },
      { axis: 'loopCW', t: 0.34, speed: 17, dir: 1, laneOffset: 4.5 },
      { axis: 'loopCW', t: 0.62, speed: 14, dir: 1, laneOffset: 4.5 },
      { axis: 'loopCCW', t: 0.2, speed: 16, dir: -1, laneOffset: -4.5 },
      { axis: 'loopCCW', t: 0.72, speed: 15, dir: -1, laneOffset: -4.5 },
      // Outer Coastal Highway Ring (±130)
      { axis: 'loopCW', t: 0.14, speed: 22, dir: 1, laneOffset: 61.5 },
      { axis: 'loopCW', t: 0.48, speed: 24, dir: 1, laneOffset: 61.5 },
      { axis: 'loopCW', t: 0.82, speed: 21, dir: 1, laneOffset: 61.5 },
      { axis: 'loopCCW', t: 0.3, speed: 23, dir: -1, laneOffset: 52.5 },
      { axis: 'loopCCW', t: 0.76, speed: 20, dir: -1, laneOffset: 52.5 },
      // Central cross avenues
      { axis: 'ns', t: -0.4, speed: 15, dir: 1, laneOffset: 4.8 },
      { axis: 'ew', t: 0.35, speed: 14, dir: -1, laneOffset: -4.8 },
    ];

    configs.forEach((cfg, idx) => {
      const group = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: colors[idx % colors.length], roughness: 0.3, metalness: 0.4 });
      const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 4.0), bodyMat);
      chassis.position.y = 0.62;
      chassis.castShadow = true;
      group.add(chassis);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.52, 1.8), glassMat);
      cabin.position.set(0, 1.18, 0.12);
      cabin.castShadow = true;
      group.add(cabin);

      for (const s of [-1, 1]) {
        const hl = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.16, 0.1), hlMat);
        hl.position.set(s * 0.62, 0.68, -2.02);
        group.add(hl);
        const tl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.1), tlMat);
        tl.position.set(s * 0.62, 0.68, 2.02);
        group.add(tl);
      }

      const wheels: THREE.Mesh[] = [];
      for (const wx of [-0.96, 0.96]) {
        for (const wz of [-1.2, 1.2]) {
          const w = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 10), wheelMat);
          w.rotation.z = Math.PI / 2;
          w.position.set(wx, 0.36, wz);
          group.add(w);
          wheels.push(w);
        }
      }

      const car: TrafficCar = {
        group,
        x: 0,
        z: 0,
        heading: 0,
        speed: cfg.speed,
        axis: cfg.axis,
        t: cfg.t,
        dir: cfg.dir,
        laneOffset: cfg.laneOffset,
        wheels,
      };
      this.positionTrafficCar(car, 0);
      this.scene.add(group);
      this.trafficCars.push(car);
    });
  }

  private positionTrafficCar(car: TrafficCar, dt: number): void {
    const loopR = 74;
    const perimeter = loopR * 8;
    if (car.axis === 'loopCW' || car.axis === 'loopCCW') {
      car.t = (car.t + (car.speed * car.dir * dt) / perimeter + 1) % 1;
      const seg = car.t * 4;
      const lane = loopR + car.laneOffset;
      if (seg < 1) {
        car.x = -lane + seg * 2 * lane;
        car.z = -lane;
        car.heading = car.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
      } else if (seg < 2) {
        car.x = lane;
        car.z = -lane + (seg - 1) * 2 * lane;
        car.heading = car.dir > 0 ? Math.PI : 0;
      } else if (seg < 3) {
        car.x = lane - (seg - 2) * 2 * lane;
        car.z = lane;
        car.heading = car.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      } else {
        car.x = -lane;
        car.z = lane - (seg - 3) * 2 * lane;
        car.heading = car.dir > 0 ? 0 : Math.PI;
      }
    } else if (car.axis === 'ns') {
      car.t += (car.speed * car.dir * dt) / 148;
      if (car.t > 1) { car.t = 1; car.dir = -1; }
      if (car.t < -1) { car.t = -1; car.dir = 1; }
      car.x = car.laneOffset * car.dir;
      car.z = car.t * 68;
      car.heading = car.dir > 0 ? Math.PI : 0;
    } else {
      car.t += (car.speed * car.dir * dt) / 148;
      if (car.t > 1) { car.t = 1; car.dir = -1; }
      if (car.t < -1) { car.t = -1; car.dir = 1; }
      car.x = car.t * 68;
      car.z = car.laneOffset * car.dir;
      car.heading = car.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    }
    car.group.position.set(car.x, 0, car.z);
    car.group.rotation.y = car.heading;
    for (const w of car.wheels) {
      w.rotation.x -= car.speed * dt * 2.1;
    }
  }

  private buildSportsCoupe(): void {
    this.scene.add(this.carRoot);
    this.rebuildCarMesh();
  }

  private clearGroupResources(group: THREE.Group): void {
    const geos = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();
    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        geos.add(obj.geometry);
        const list = Array.isArray(obj.material) ? obj.material : [obj.material];
        list.forEach((m) => mats.add(m));
      }
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
    while (group.children.length > 0) {
      group.remove(group.children[0]);
    }
  }

  private rebuildCarMesh(): void {
    // Clear previous carBodyTilt + wheels cleanly
    this.clearGroupResources(this.carBodyTilt);
    this.frontWheelPivots.forEach((p) => {
      this.clearGroupResources(p);
      this.carRoot.remove(p);
    });
    this.wheelMeshes.forEach((w) => {
      if (w.parent === this.carRoot) {
        w.geometry.dispose();
        (w.material as THREE.Material).dispose();
        this.carRoot.remove(w);
      }
    });
    this.frontWheelPivots = [];
    this.wheelMeshes = [];
    if (this.carBodyTilt.parent !== this.carRoot) {
      this.carRoot.add(this.carBodyTilt);
    }

    const spec = VEHICLE_SPECS[this.currentVehicle];
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: spec.bodyColor,
      roughness: spec.id === 'suv' ? 0.36 : 0.14,
      metalness: spec.id === 'suv' ? 0.32 : 0.68,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });
    const underglowColor = spec.id === 'hyper' ? 0xff4d6d : spec.id === 'suv' ? 0x10b981 : spec.id === 'muscle' ? 0x8b5cf6 : 0x06b6d4;
    const underglowMat = new THREE.MeshBasicMaterial({
      color: underglowColor,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const underglow = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 4.4), underglowMat);
    underglow.rotation.x = -Math.PI / 2;
    underglow.position.y = 0.06;
    this.carBodyTilt.add(underglow);
    const accentMat = new THREE.MeshStandardMaterial({
      color: spec.accentColor,
      emissive: spec.id === 'hyper' ? 0xf59e0b : spec.id === 'gtr' ? 0x06b6d4 : 0x000000,
      emissiveIntensity: spec.id === 'suv' || spec.id === 'muscle' ? 0.04 : 0.25,
      roughness: 0.2,
      metalness: 0.45,
    });
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.35, metalness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.06, metalness: 0.9 });
    const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.18, metalness: 0.92 });
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88 });
    const caliperColor = spec.id === 'hyper' ? 0xfbbf24 : spec.id === 'muscle' ? 0xef4444 : spec.id === 'suv' ? 0x34d399 : 0x22d3ee;
    const caliperMat = new THREE.MeshStandardMaterial({ color: caliperColor, emissive: caliperColor, emissiveIntensity: 0.5 });
    const headlightMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef9c3, emissiveIntensity: 2.0 });
    this.brakeLightMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.85 });

    // Soft ground contact shadow blob beneath every car
    const sc = document.createElement('canvas');
    sc.width = 64; sc.height = 64;
    const sg = sc.getContext('2d')!;
    const grad = sg.createRadialGradient(32, 32, 4, 32, 32, 30);
    grad.addColorStop(0, 'rgba(15,23,42,0.58)');
    grad.addColorStop(0.65, 'rgba(15,23,42,0.22)');
    grad.addColorStop(1, 'rgba(15,23,42,0)');
    sg.fillStyle = grad;
    sg.fillRect(0, 0, 64, 64);
    const shadowTex = new THREE.CanvasTexture(sc);
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(spec.id === 'suv' ? 3.2 : 3.0, spec.id === 'suv' ? 5.6 : 5.3),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    shadowMesh.position.y = 0.04;
    this.carBodyTilt.add(shadowMesh);

    // Common aero lower kit: front splitter, side skirts, rear diffuser
    const bodyW = spec.id === 'hyper' ? 2.24 : spec.id === 'suv' ? 2.22 : spec.id === 'muscle' ? 2.16 : 2.08;
    const bodyL = spec.id === 'suv' ? 4.78 : spec.id === 'hyper' ? 4.68 : 4.52;
    const skirtY = spec.id === 'suv' ? 0.48 : 0.34;
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(bodyW + 0.14, 0.09, 0.56), carbonMat);
    splitter.position.set(0, skirtY, -bodyL * 0.5 - 0.05);
    this.carBodyTilt.add(splitter);
    for (const s of [-1, 1]) {
      const skirt = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, bodyL * 0.62), carbonMat);
      skirt.position.set(s * (bodyW * 0.5 + 0.03), skirtY, 0);
      this.carBodyTilt.add(skirt);
    }
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.08, 0.22, 0.42), carbonMat);
    diffuser.position.set(0, skirtY + 0.04, bodyL * 0.5 - 0.06);
    this.carBodyTilt.add(diffuser);

    if (spec.id === 'suv') {
      // Emerald/sand luxury wide-body SUV + roof rack + rear spare tire + bullbar
      const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.86, bodyL), bodyMat);
      lower.position.y = 0.86;
      lower.castShadow = true;
      this.carBodyTilt.add(lower);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.16, 0.82, 3.05), glassMat);
      cabin.position.set(0, 1.66, 0.32);
      cabin.castShadow = true;
      this.carBodyTilt.add(cabin);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.12, 0.16, 3.12), accentMat);
      roof.position.set(0, 2.1, 0.32);
      this.carBodyTilt.add(roof);

      for (const s of [-0.74, 0.74]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.14, 2.6), chromeMat);
        rail.position.set(s, 2.24, 0.32);
        this.carBodyTilt.add(rail);
      }
      // Rear tailgate spare tire
      const spare = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.28, 16), tireMat);
      spare.rotation.x = Math.PI / 2;
      spare.position.set(0, 1.12, bodyL * 0.5 + 0.14);
      this.carBodyTilt.add(spare);
      const bullbar = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.32, 0.16), chromeMat);
      bullbar.position.set(0, 0.72, -bodyL * 0.5 - 0.1);
      this.carBodyTilt.add(bullbar);
    } else if (spec.id === 'hyper') {
      // Sunset-coral/gold low wedge Hypercar + roof air intake + wide active wing
      const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.44, bodyL), bodyMat);
      lower.position.y = 0.56;
      lower.castShadow = true;
      this.carBodyTilt.add(lower);

      const nose = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.12, 0.22, 1.72), bodyMat);
      nose.position.set(0, 0.73, -1.46);
      nose.rotation.x = 0.16;
      this.carBodyTilt.add(nose);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.04, bodyL - 0.1), accentMat);
      stripe.position.set(0, 0.8, -0.02);
      this.carBodyTilt.add(stripe);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.46, 1.92), glassMat);
      cabin.position.set(0, 1.0, 0.1);
      cabin.castShadow = true;
      this.carBodyTilt.add(cabin);

      // Angled A-pillars + roof air intake scoop
      for (const s of [-0.82, 0.82]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.52, 0.14), accentMat);
        pillar.position.set(s, 0.98, -0.78);
        pillar.rotation.x = -0.58;
        this.carBodyTilt.add(pillar);
      }
      const intake = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.88), carbonMat);
      intake.position.set(0, 1.28, 0.52);
      this.carBodyTilt.add(intake);

      for (const s of [-0.8, 0.8]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.36, 0.26), carbonMat);
        strut.position.set(s, 0.96, 2.04);
        this.carBodyTilt.add(strut);
      }
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.09, 0.54), accentMat);
      wing.position.set(0, 1.18, 2.1);
      wing.rotation.x = -0.14;
      this.carBodyTilt.add(wing);
    } else if (spec.id === 'muscle') {
      // Electric violet Vice Muscle + twin white stripes + chrome blower hood scoop
      const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.64, bodyL), bodyMat);
      lower.position.y = 0.66;
      lower.castShadow = true;
      this.carBodyTilt.add(lower);

      for (const s of [-0.36, 0.36]) {
        const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, bodyL - 0.06), accentMat);
        stripe.position.set(s, 1.0, 0);
        this.carBodyTilt.add(stripe);
      }

      const blower = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.26, 0.96), chromeMat);
      blower.position.set(0, 1.12, -1.08);
      this.carBodyTilt.add(blower);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.56, 1.88), glassMat);
      cabin.position.set(0, 1.24, 0.32);
      cabin.castShadow = true;
      this.carBodyTilt.add(cabin);

      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.1, 1.48), bodyMat);
      roof.position.set(0, 1.54, 0.34);
      this.carBodyTilt.add(roof);

      const ducktail = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.12, 0.2, 0.28), bodyMat);
      ducktail.position.set(0, 1.06, bodyL * 0.5 - 0.14);
      ducktail.rotation.x = -0.35;
      this.carBodyTilt.add(ducktail);
    } else {
      // GT-R Coupe: cyan metallic + dark carbon hood + vents + tall dual-strut GT wing
      const lower = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.56, bodyL), bodyMat);
      lower.position.y = 0.62;
      lower.castShadow = true;
      this.carBodyTilt.add(lower);

      const hood = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.2, 1.56), carbonMat);
      hood.position.set(0, 0.88, -1.25);
      hood.rotation.x = 0.1;
      this.carBodyTilt.add(hood);

      const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.56, 1.95), glassMat);
      cabin.position.set(0, 1.18, 0.22);
      cabin.castShadow = true;
      this.carBodyTilt.add(cabin);

      for (const s of [-0.84, 0.84]) {
        const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.12), bodyMat);
        pillar.position.set(s, 1.18, -0.72);
        pillar.rotation.x = -0.45;
        this.carBodyTilt.add(pillar);
      }

      const roof = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.1, 1.45), bodyMat);
      roof.position.set(0, 1.48, 0.26);
      this.carBodyTilt.add(roof);

      for (const s of [-0.72, 0.72]) {
        const strut = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.44, 0.24), carbonMat);
        strut.position.set(s, 1.12, 1.92);
        this.carBodyTilt.add(strut);
      }
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.1, 0.46), carbonMat);
      wing.position.set(0, 1.38, 1.96);
      wing.rotation.x = -0.12;
      this.carBodyTilt.add(wing);
    }

    // Crisp wide LED headlight light-bar & full-width tailgate LED light bar
    const rearZ = bodyL * 0.5 + 0.02;
    const frontZ = -bodyL * 0.5 - 0.02;
    const hlBar = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.28, 0.12, 0.09), headlightMat);
    hlBar.position.set(0, spec.id === 'suv' ? 0.92 : 0.64, frontZ);
    this.carBodyTilt.add(hlBar);

    const tlBar = new THREE.Mesh(new THREE.BoxGeometry(bodyW - 0.26, 0.14, 0.1), this.brakeLightMat);
    tlBar.position.set(0, spec.id === 'suv' ? 0.98 : 0.7, rearZ);
    this.carBodyTilt.add(tlBar);

    // Dual chrome exhaust pipes
    for (const s of [-0.48, 0.48]) {
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.34, 10), chromeMat);
      pipe.rotation.x = Math.PI / 2;
      pipe.position.set(s, skirtY + 0.06, rearZ + 0.08);
      this.carBodyTilt.add(pipe);
    }

    const flameGeo = new THREE.ConeGeometry(0.22, 1.65, 8);
    flameGeo.rotateX(Math.PI / 2);
    const flameMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.9 });
    this.flameLeft = new THREE.Mesh(flameGeo, flameMat);
    this.flameLeft.position.set(-0.48, skirtY + 0.06, rearZ + 0.72);
    this.flameLeft.visible = false;
    this.carBodyTilt.add(this.flameLeft);

    this.flameRight = new THREE.Mesh(flameGeo, flameMat);
    this.flameRight.position.set(0.48, skirtY + 0.06, rearZ + 0.72);
    this.flameRight.visible = false;
    this.carBodyTilt.add(this.flameRight);

    // Detailed wheels: dark rubber tire + spoked alloy rim + glowing brake caliper
    const wRadius = spec.id === 'suv' ? 0.49 : 0.41;
    const wheelX = bodyW * 0.5 + 0.02;
    const wheelPositions = [
      { x: -wheelX, y: wRadius, z: -1.4, front: true, wide: false },
      { x: wheelX, y: wRadius, z: -1.4, front: true, wide: false },
      { x: -wheelX, y: wRadius, z: 1.4, front: false, wide: spec.id === 'muscle' },
      { x: wheelX, y: wRadius, z: 1.4, front: false, wide: spec.id === 'muscle' },
    ];
    for (const wp of wheelPositions) {
      const tireW = wp.wide ? 0.44 : spec.id === 'suv' ? 0.4 : 0.34;
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(wRadius, wRadius, tireW, 16), tireMat);
      tire.rotation.z = Math.PI / 2;
      tire.castShadow = true;

      const rim = new THREE.Mesh(new THREE.CylinderGeometry(wRadius * 0.62, wRadius * 0.62, tireW + 0.02, 10), chromeMat);
      tire.add(rim);

      // Spoke bar accents on alloy rim
      for (let i = 0; i < 3; i++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(tireW + 0.04, wRadius * 1.15, 0.07), carbonMat);
        spoke.rotation.y = (i * Math.PI) / 3;
        tire.add(spoke);
      }

      const cal = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.24, 0.22), caliperMat);
      cal.position.set(wp.x < 0 ? -0.1 : 0.1, 0.05, 0.08);
      if (wp.front) {
        const pivot = new THREE.Group();
        pivot.position.set(wp.x, wp.y, wp.z);
        pivot.add(tire);
        pivot.add(cal);
        this.carRoot.add(pivot);
        this.frontWheelPivots.push(pivot);
      } else {
        tire.position.set(wp.x, wp.y, wp.z);
        this.carRoot.add(tire);
      }
      this.wheelMeshes.push(tire);
    }
  }

  private buildParticlePool(): void {
    for (let i = 0; i < 80; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particles.push({
        mesh,
        mat,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 1,
        gravity: 0,
        baseScale: 1,
        grow: 0,
      });
    }
  }

  private spawnParticle(
    pos: THREE.Vector3,
    vel: THREE.Vector3,
    color: number,
    life: number,
    scale = 1,
    gravity = 0,
    grow = 0
  ): void {
    const p = this.particles.find((item) => item.life <= 0);
    if (!p) return;
    p.mesh.position.copy(pos);
    p.vel.copy(vel);
    p.mat.color.setHex(color);
    p.mat.opacity = 0.92;
    p.mesh.visible = true;
    p.life = life;
    p.maxLife = life;
    p.gravity = gravity;
    p.baseScale = scale;
    p.grow = grow;
    p.mesh.scale.setScalar(scale);
  }

  private emitBurst(pos: THREE.Vector3, count: number, color: number, speed = 8, gravity = 12): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.4 + Math.random() * 0.8) * speed;
      this.spawnParticle(
        pos,
        new THREE.Vector3(Math.cos(ang) * spd, 2.2 + Math.random() * speed * 0.65, Math.sin(ang) * spd),
        color,
        0.45 + Math.random() * 0.45,
        0.85 + Math.random() * 0.75,
        gravity,
        -0.4
      );
    }
  }

  private sampleRampHeight(x: number, z: number): { height: number; slopeAngle: number; ramp: RampDef | null } {
    for (const r of this.ramps) {
      const dx = x - r.x;
      const dz = z - r.z;
      const along = dx * r.dirX + dz * r.dirZ;
      const side = dx * r.rightX + dz * r.rightZ;
      if (Math.abs(side) <= r.width * 0.5 && Math.abs(along) <= r.length * 0.5) {
        const t = THREE.MathUtils.clamp((along + r.length * 0.5) / r.length, 0, 1);
        return { height: t * r.height, slopeAngle: Math.atan2(r.height, r.length), ramp: r };
      }
    }
    return { height: 0, slopeAngle: 0, ramp: null };
  }

  // ---------- Main Update Loop ----------
  public update(deltaTime: number): void {
    if (this.disposed) return;
    const dt = Math.min(deltaTime, 0.05);
    this.time += dt;
    const reducedMotion = this.ctx.getSettings().reducedMotion;

    // Ocean scroll, palm breeze, arch glow, waypoint pulse
    this.waterTime += dt;
    if (this.oceanMat.map) {
      this.oceanMat.map.offset.x = (this.waterTime * 0.04) % 1;
      this.oceanMat.map.offset.y = (this.waterTime * 0.025) % 1;
    }
    for (const p of this.palms) {
      p.crown.rotation.x = p.baseRotX + Math.sin(this.time * p.speed + p.phase) * 0.055;
      p.crown.rotation.z = p.baseRotZ + Math.cos(this.time * p.speed * 0.8 + p.phase) * 0.055;
    }
    for (const c of this.clouds) {
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 260) c.group.position.x = -260;
    }
    const pulse = 0.5 + 0.5 * Math.sin(this.time * 4.2);
    this.archMats.forEach((m, i) => {
      m.emissiveIntensity = 0.65 + 0.55 * (0.5 + 0.5 * Math.sin(this.time * 3.0 + i * 1.1));
    });
    if (this.waypointGroup.visible) {
      this.waypointBeamMat.opacity = 0.22 + pulse * 0.14;
      const rs = 0.94 + pulse * 0.14;
      this.waypointRing.scale.set(rs, rs, 1);
    }
    for (const r of this.blitzRings) {
      if (!r.passed && r.group.visible) {
        r.ring.rotation.z += dt * 1.25;
      }
    }

    // Move ambient traffic smoothly even on pause/title preview
    if (!this.paused) {
      for (const tc of this.trafficCars) {
        this.positionTrafficCar(tc, dt);
      }
    }

    if (this.paused || !this.running) {
      this.updateCamera(dt);
      return;
    }

    if (!this.completed) {
      this.elapsedMs += dt * 1000;
    }
    if (this.bumpCooldown > 0) this.bumpCooldown -= dt;

    // Input read
    const throttle = (this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0) -
                     (this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0);
    const steerInput = (this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0) -
                       (this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0);
    const handbrake = this.keys.has('Space') || this.touchDrift;
    const wantBoost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.touchNitro;

    const fwdX = -Math.sin(this.carHeading);
    const fwdZ = -Math.cos(this.carHeading);
    const rightX = Math.cos(this.carHeading);
    const rightZ = -Math.sin(this.carHeading);

    let forwardSpeed = this.carVel.x * fwdX + this.carVel.z * fwdZ;
    let lateralSpeed = this.carVel.x * rightX + this.carVel.z * rightZ;

    this.boosting = wantBoost && this.nitro > 1;
    if (this.boosting) {
      this.nitro = Math.max(0, this.nitro - dt * 32);
    }

    const spec = VEHICLE_SPECS[this.currentVehicle];
    const baseAccel = throttle >= 0 ? spec.accel : 26;
    const boostAccel = this.boosting ? spec.boostAccel : 0;
    const maxSpeed = this.boosting ? spec.boostSpeed : spec.topSpeed;

    if (this.grounded) {
      if (throttle !== 0) forwardSpeed += throttle * baseAccel * dt;
      else forwardSpeed *= Math.exp(-1.55 * dt);
      if (this.boosting) forwardSpeed += boostAccel * dt;
      forwardSpeed = THREE.MathUtils.clamp(forwardSpeed, -18, maxSpeed);

      const speedFactor = THREE.MathUtils.clamp(Math.abs(forwardSpeed) / 14, 0, 1);
      const reverseFlip = forwardSpeed < -0.5 ? -1 : 1;
      const steerRate = handbrake ? spec.steerRate + 0.65 : spec.steerRate;
      this.carHeading += steerInput * steerRate * speedFactor * reverseFlip * dt;

      const nFwdX = -Math.sin(this.carHeading);
      const nFwdZ = -Math.cos(this.carHeading);
      const nRightX = Math.cos(this.carHeading);
      const nRightZ = -Math.sin(this.carHeading);

      const grip = handbrake ? spec.driftGrip : spec.grip;
      lateralSpeed *= Math.exp(-grip * dt);
      if (handbrake && Math.abs(forwardSpeed) > 10 && Math.abs(steerInput) > 0.1) {
        lateralSpeed += steerInput * -forwardSpeed * spec.driftKick * dt;
      }

      this.carVel.x = nFwdX * forwardSpeed + nRightX * lateralSpeed;
      this.carVel.z = nFwdZ * forwardSpeed + nRightZ * lateralSpeed;

      const slipSpeed = Math.abs(lateralSpeed);
      this.drifting = (handbrake || slipSpeed > 6.5) && slipSpeed > 3.2 && Math.abs(forwardSpeed) > 8;
      if (this.drifting) {
        this.nitro = Math.min(100, this.nitro + dt * spec.nitroCharge);
        const addPts = dt * (38 + slipSpeed * 4.2);
        this.driftChain += addPts;
        this.driftChainTimer = 1.05;

        // M3 — Drift Fever progress
        if (!this.completedMissions[2]) {
          this.driftMissionPts += addPts;
          if (this.activeMission === 3 && this.driftMissionPts >= DRIFT_FEVER_GOAL) {
            this.completeMission(3, 'M3 Drift Fever');
          }
        }

        // Pooled tire-smoke puffs & dark drift skid marks behind rear wheels (reducedMotion-aware)
        if (!reducedMotion) {
          this.skidTimer -= dt;
          if (this.skidTimer <= 0 && this.carPos.y < 0.18) {
            this.skidTimer = 0.032;
            for (const side of [-0.94, 0.94]) {
              const sk = this.skidPool[this.skidCursor % this.skidPool.length];
              this.skidCursor++;
              sk.position.set(
                this.carPos.x + nRightX * side - nFwdX * 1.4,
                0.045,
                this.carPos.z + nRightZ * side - nFwdZ * 1.4
              );
              sk.rotation.y = this.carHeading;
              sk.visible = true;
            }
          }
          this.smokeTimer -= dt;
          if (this.smokeTimer <= 0) {
            this.smokeTimer = 0.04;
            for (const side of [-0.92, 0.92]) {
              const p = new THREE.Vector3(
                this.carPos.x + nRightX * side - nFwdX * 1.7,
                this.carPos.y + 0.2,
                this.carPos.z + nRightZ * side - nFwdZ * 1.7
              );
              this.spawnParticle(
                p,
                new THREE.Vector3((Math.random() - 0.5) * 1.8, 1.3 + Math.random() * 1.1, (Math.random() - 0.5) * 1.8),
                handbrake ? 0xf8fafc : 0xe2e8f0,
                0.52,
                0.72,
                -0.6,
                2.5
              );
            }
          }
        }
      }
    } else {
      this.carHeading += steerInput * 0.7 * dt;
      this.carVel.y -= GRAVITY * dt;
      this.airTime += dt;

      // M2 — Stunt Jump airtime accumulation
      if (!this.completedMissions[1]) {
        this.stuntAirtime += dt;
        if (this.activeMission === 2 && this.stuntAirtime >= STUNT_AIRTIME_GOAL) {
          this.completeMission(2, 'M2 Stunt Jump');
        }
      }
    }

    // Bank drift chain
    if (!this.drifting && this.driftChain > 0) {
      this.driftChainTimer -= dt;
      if (this.driftChainTimer <= 0) {
        const banked = Math.round(this.driftChain);
        if (banked >= 10) {
          this.totalDriftPts += banked;
          this.totalScore += banked;
        }
        this.driftChain = 0;
      }
    }

    // Integrate XZ position
    this.carPos.x += this.carVel.x * dt;
    this.carPos.z += this.carVel.z * dt;

    // Island perimeter guardrail (allows driving onto South Sunset Causeway AND East Marina Bridge!)
    const onSouthBridge = Math.abs(this.carPos.x) < 10.2 && this.carPos.z >= CITY_HALF;
    const onEastBridge = Math.abs(this.carPos.z) < 10.2 && this.carPos.x >= CITY_HALF;
    const bound = CITY_HALF + 2.2;
    const southLimit = onSouthBridge || this.carPos.z > CITY_HALF + 34 ? 222 : bound;
    const eastLimit = onEastBridge || this.carPos.x > CITY_HALF + 34 ? 222 : bound;

    if (this.carPos.x < -bound) {
      this.carPos.x = -bound;
      this.carVel.x = Math.abs(this.carVel.x) * 0.35;
      this.onWallBump();
    } else if (this.carPos.x > eastLimit) {
      this.carPos.x = eastLimit;
      this.carVel.x = -Math.abs(this.carVel.x) * 0.35;
      this.onWallBump();
    }
    if (this.carPos.z < -bound) {
      this.carPos.z = -bound;
      this.carVel.z = Math.abs(this.carVel.z) * 0.35;
      this.onWallBump();
    } else if (this.carPos.z > southLimit) {
      this.carPos.z = southLimit;
      this.carVel.z = -Math.abs(this.carVel.z) * 0.35;
      this.onWallBump();
    }

    // Building AABB collision
    for (const c of this.colliders) {
      if (this.carPos.y > c.height + 0.5) continue;
      const closestX = THREE.MathUtils.clamp(this.carPos.x, c.minX, c.maxX);
      const closestZ = THREE.MathUtils.clamp(this.carPos.z, c.minZ, c.maxZ);
      const dx = this.carPos.x - closestX;
      const dz = this.carPos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < CAR_RADIUS * CAR_RADIUS) {
        const dist = Math.sqrt(distSq) || 0.001;
        const nx = dx / dist;
        const nz = dz / dist;
        const pen = CAR_RADIUS - dist;
        this.carPos.x += nx * pen;
        this.carPos.z += nz * pen;

        const vn = this.carVel.x * nx + this.carVel.z * nz;
        if (vn < 0) {
          this.carVel.x -= 1.3 * vn * nx;
          this.carVel.z -= 1.3 * vn * nz;
          this.carVel.x *= 0.88;
          this.carVel.z *= 0.88;
          if (-vn > 5) {
            this.onWallBump(new THREE.Vector3(closestX, this.carPos.y + 0.8, closestZ));
          }
        }
      }
    }

    // Ambient traffic circle-vs-circle soft collision pushout
    if (this.carPos.y < 1.8) {
      const minDist = CAR_RADIUS + TRAFFIC_RADIUS;
      for (const tc of this.trafficCars) {
        const dx = this.carPos.x - tc.x;
        const dz = this.carPos.z - tc.z;
        const dSq = dx * dx + dz * dz;
        if (dSq < minDist * minDist) {
          const d = Math.sqrt(dSq) || 0.001;
          const nx = dx / d;
          const nz = dz / d;
          const push = minDist - d;
          this.carPos.x += nx * push;
          this.carPos.z += nz * push;
          const vn = this.carVel.x * nx + this.carVel.z * nz;
          if (vn < 0) {
            this.carVel.x -= 1.25 * vn * nx;
            this.carVel.z -= 1.25 * vn * nz;
          }
          this.carVel.x += nx * (4 / spec.ramPower);
          this.carVel.z += nz * (4 / spec.ramPower);
          this.onWallBump(new THREE.Vector3((this.carPos.x + tc.x) * 0.5, 0.9, (this.carPos.z + tc.z) * 0.5));
        }
      }
    }

    // Ramp sampling & jump physics
    const sample = this.sampleRampHeight(this.carPos.x, this.carPos.z);
    if (this.grounded) {
      const prevY = this.carPos.y;
      if (sample.ramp && sample.height >= prevY - 0.5) {
        this.carPos.y = sample.height;
        const rampSpeed = this.carVel.x * sample.ramp.dirX + this.carVel.z * sample.ramp.dirZ;
        if (sample.height > sample.ramp.height * 0.84 && rampSpeed > 11 && this.time - this.lastRampTime > 0.45) {
          this.grounded = false;
          this.airTime = 0;
          this.lastRampTime = this.time;
          this.carVel.y = Math.max(10.5, rampSpeed * 0.42);
          this.totalJumps += 1;
          this.totalScore += 100;
          this.ctx.audio.playJump();
          this.emitBurst(this.carPos.clone().add(new THREE.Vector3(0, 0.4, 0)), 10, 0x22d3ee, 9, 14);
          this.ctx.onNotify('Stunt Jump! +100', 'success');
        }
      } else if (prevY > 0.08 && !sample.ramp) {
        this.grounded = false;
        this.airTime = 0;
        this.carVel.y = Math.max(this.carVel.y, 2);
      } else {
        this.carPos.y = 0;
        this.carVel.y = 0;
      }
    } else {
      this.carPos.y += this.carVel.y * dt;
      const groundH = sample.height;
      if (this.carPos.y <= groundH && this.carVel.y <= 0) {
        this.carPos.y = groundH;
        this.grounded = true;
        const impact = Math.abs(this.carVel.y);
        this.carVel.y = 0;
        if (this.airTime > 0.35) {
          this.bodySquash = Math.min(0.28, impact * 0.018);
          this.ctx.audio.playLand();
          this.emitBurst(this.carPos.clone().add(new THREE.Vector3(0, 0.25, 0)), 8, 0xfef3c7, 6, 8);
        }
      }
    }

    // Active Mission Logic
    if (this.activeMission === 1 && !this.completedMissions[0]) {
      this.deliveryTimeLeft -= dt;
      if (this.deliveryTimeLeft <= 0) {
        this.deliveryTimeLeft = DELIVERY_TIME_LIMIT;
        this.deliveryIndex = 0;
        this.refreshMissionVisuals();
        this.ctx.audio.playInvalid();
        this.ctx.onNotify('Delivery timer expired! Resetting stops — press 1 or chase Stop 1.', 'warn');
      } else {
        const stop = this.deliveryStops[this.deliveryIndex];
        if (stop && Math.hypot(this.carPos.x - stop.x, this.carPos.z - stop.z) < 7.5) {
          this.deliveryIndex += 1;
          this.totalScore += 150;
          this.nitro = Math.min(100, this.nitro + 20);
          this.emitBurst(new THREE.Vector3(stop.x, 2.0, stop.z), 14, 0xfde047, 11, 10);
          if (this.deliveryIndex >= this.deliveryStops.length) {
            this.completeMission(1, 'M1 Express Delivery');
          } else {
            this.ctx.audio.playPickup();
            this.ctx.onNotify(`Delivery Stop ${this.deliveryIndex}/4! +150 pts`, 'success');
            this.refreshMissionVisuals();
          }
        }
      }
    }

    if (this.activeMission === 4 && !this.completedMissions[3]) {
      for (const r of this.blitzRings) {
        if (!r.passed && Math.hypot(this.carPos.x - r.x, this.carPos.z - r.z) < 8.4) {
          r.passed = true;
          this.blitzCleared += 1;
          this.totalScore += 150;
          this.nitro = Math.min(100, this.nitro + 22);
          this.emitBurst(new THREE.Vector3(r.x, 3.0, r.z), 16, 0xa78bfa, 12, 10);
          if (this.blitzCleared >= this.blitzRings.length) {
            this.completeMission(4, 'M4 Ring Blitz');
          } else {
            this.ctx.audio.playPickup();
            this.ctx.onNotify(`Ring Blitz ${this.blitzCleared}/${this.blitzRings.length}! +150 pts`, 'success');
            this.refreshMissionVisuals();
          }
        }
      }
    }

    // Keep waypoint pinned to nearest ramp during M2
    if (this.activeMission === 2 && !this.completedMissions[1]) {
      const target = this.getActiveTarget();
      if (target) {
        this.waypointGroup.position.set(target.x, 0, target.z);
      }
    }

    // Update car transforms & visual juice
    this.carRoot.position.copy(this.carPos);
    this.carRoot.rotation.y = this.carHeading;

    this.steerVisual = THREE.MathUtils.lerp(this.steerVisual, steerInput * 0.48, Math.min(1, dt * 12));
    this.frontWheelPivots.forEach((p) => { p.rotation.y = this.steerVisual; });
    this.wheelSpin -= forwardSpeed * dt * 2.1;
    this.wheelMeshes.forEach((w) => { w.rotation.x = this.wheelSpin; });

    const targetPitch = (!this.grounded
      ? THREE.MathUtils.clamp(this.carVel.y * 0.018, -0.22, 0.22)
      : (sample.ramp ? sample.slopeAngle * 0.85 : throttle * -0.045 + (this.boosting ? -0.055 : 0))) * spec.pitchScale;
    const targetRoll = THREE.MathUtils.clamp(-lateralSpeed * 0.012 - steerInput * 0.05, -0.18, 0.18) * spec.rollScale;
    this.bodyPitch = THREE.MathUtils.lerp(this.bodyPitch, targetPitch, Math.min(1, dt * 10));
    this.bodyRoll = THREE.MathUtils.lerp(this.bodyRoll, targetRoll, Math.min(1, dt * 10));
    this.bodySquash = THREE.MathUtils.lerp(this.bodySquash, 0, Math.min(1, dt * 12));

    this.carBodyTilt.rotation.x = this.bodyPitch;
    this.carBodyTilt.rotation.z = this.bodyRoll;
    this.carBodyTilt.position.y = -this.bodySquash * 0.45;
    this.carBodyTilt.scale.set(1 + this.bodySquash * 0.25, 1 - this.bodySquash * 0.35, 1 + this.bodySquash * 0.15);

    // Bright red brake taillight flare when braking/reversing (S) or handbrake drifting (Space)
    this.brakeLightMat.emissiveIntensity = throttle < 0 || handbrake ? 3.2 : 0.65;

    // Nitro exhaust flames
    this.flameLeft.visible = this.boosting;
    this.flameRight.visible = this.boosting;
    if (this.boosting) {
      const flicker = 0.85 + Math.random() * 0.45;
      this.flameLeft.scale.set(1, 1, flicker);
      this.flameRight.scale.set(1, 1, flicker);
    }

    // Update particles
    for (const p of this.particles) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      const t = 1 - p.life / p.maxLife;
      p.mat.opacity = (1 - t) * 0.9;
      p.mesh.scale.setScalar(Math.max(0.05, p.baseScale + p.grow * t));
    }

    this.updateCamera(dt, Math.abs(forwardSpeed));
    this.drawMinimap();

    this.hudTimer += dt;
    if (this.hudTimer > 0.08) {
      this.hudTimer = 0;
      this.pushHud(Math.abs(forwardSpeed));
    }
  }

  private onWallBump(sparkPos?: THREE.Vector3): void {
    if (this.bumpCooldown > 0) return;
    this.bumpCooldown = 0.25;
    this.ctx.audio.playInvalid();
    if (sparkPos) {
      this.emitBurst(sparkPos, 6, 0xfb923c, 7, 14);
    }
  }

  private updateCamera(dt: number, speed = 0): void {
    if (!this.dragActive && speed > 4) {
      this.orbitYawOffset = THREE.MathUtils.lerp(this.orbitYawOffset, 0, Math.min(1, dt * 1.8));
      this.orbitPitchOffset = THREE.MathUtils.lerp(this.orbitPitchOffset, 0, Math.min(1, dt * 1.4));
    }

    const camYaw = this.carHeading + this.orbitYawOffset;
    const dist = 10.6 + (this.boosting ? 1.4 : 0);
    const height = 4.6 + this.orbitPitchOffset * 6;

    const targetPos = new THREE.Vector3(
      this.carPos.x + Math.sin(camYaw) * dist,
      this.carPos.y + height,
      this.carPos.z + Math.cos(camYaw) * dist
    );
    this.camera.position.lerp(targetPos, Math.min(1, dt * 8.5));

    const lookAt = new THREE.Vector3(
      this.carPos.x - Math.sin(this.carHeading) * 3.8,
      this.carPos.y + 1.45,
      this.carPos.z - Math.cos(this.carHeading) * 3.8
    );
    this.camera.lookAt(lookAt);

    const reduced = this.ctx.getSettings().reducedMotion;
    const targetFov = !reduced && this.boosting ? this.nitroFov : this.baseFov;
    const nextFov = THREE.MathUtils.lerp(this.camera.fov, targetFov, Math.min(1, dt * 7.5));
    if (Math.abs(nextFov - this.camera.fov) > 0.02) {
      this.camera.fov = nextFov;
      this.camera.updateProjectionMatrix();
    }
  }

  private finishAllMissions(): void {
    this.completed = true;
    if (this.driftChain > 0) {
      const banked = Math.round(this.driftChain);
      this.totalDriftPts += banked;
      this.totalScore += banked;
      this.driftChain = 0;
    }
    const timeSec = this.elapsedMs / 1000;
    const score = Math.round(this.totalScore);
    const medal: Medal = score >= 1500 ? 'gold' : score >= 1000 ? 'silver' : 'bronze';

    const optionalObjectives: string[] = [];
    if (this.totalDriftPts >= 400) optionalObjectives.push('Drift Fever Master');
    if (this.totalJumps >= 2) optionalObjectives.push('Stunt Flyer (2+ jumps)');
    if (timeSec < 95) optionalObjectives.push('Speed Runner');

    this.result = {
      attemptId: `drift-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      gameId: 'driftcity',
      completed: true,
      score,
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.getCompletedCount(),
      collectiblesTotal: TOTAL_MISSIONS,
      optionalObjectives,
      completedAt: Date.now(),
      summaryNote: `All 4 Side Missions complete in ${timeSec.toFixed(1)}s • Drift +${this.totalDriftPts} • Jumps: ${this.totalJumps}`,
    };

    this.ctx.audio.playVictory();
    this.ctx.onComplete(this.result);
    this.ctx.onNotify('All 4 Side Missions cleared! Keep cruising Drift City freely!', 'success');
  }

  private getMissionProgressText(): string {
    if (this.completed) return 'All Done!';
    switch (this.activeMission) {
      case 1:
        return this.completedMissions[0]
          ? 'Delivery ✓'
          : `Delivery ${this.deliveryIndex}/4 • ${Math.max(0, Math.ceil(this.deliveryTimeLeft))}s`;
      case 2:
        return this.completedMissions[1]
          ? 'Stunts ✓'
          : `Stunt ${this.stuntAirtime.toFixed(1)}/${STUNT_AIRTIME_GOAL}s`;
      case 3:
        return this.completedMissions[2]
          ? 'Drift ✓'
          : `Drift ${Math.min(DRIFT_FEVER_GOAL, Math.round(this.driftMissionPts))}/${DRIFT_FEVER_GOAL}`;
      case 4:
        return this.completedMissions[3]
          ? 'Blitz ✓'
          : `Blitz ${this.blitzCleared}/${this.blitzRings.length}`;
    }
  }

  private pushHud(speed = 0): void {
    const kmh = Math.round(speed * 3.1);
    const nitroPct = Math.round(this.nitro);
    const done = this.getCompletedCount();
    const displayScore = Math.round(this.totalScore + this.driftChain);

    const missionHints: Record<MissionId, string> = {
      1: 'Follow the golden sky beam — hit 4 Delivery stops before time runs out!',
      2: 'Launch off cyan stunt ramps to accumulate 2.5s of airtime!',
      3: 'Hold Space around corners to slide and rack up 400 Drift pts!',
      4: 'Sprint through the 5 glowing violet Ring Blitz arches!',
    };

    this.ctx.onHudUpdate({
      title: 'Drift City',
      objective: this.completed
        ? 'All Side Missions Complete! Keep cruising or press R to reset.'
        : missionHints[this.activeMission],
      metrics: [
        { label: 'Vehicle', value: VEHICLE_SPECS[this.currentVehicle].name, accent: VEHICLE_SPECS[this.currentVehicle].hudColor },
        { label: 'Speed', value: `${kmh} km/h`, accent: this.boosting ? '#22d3ee' : undefined },
        { label: 'Nitro', value: `${nitroPct}%`, accent: nitroPct >= 30 ? '#22d3ee' : '#94a3b8' },
        { label: 'Mission', value: this.getMissionProgressText(), accent: '#fde047' },
        { label: 'Side Missions', value: `${done}/${TOTAL_MISSIONS}`, accent: done === TOTAL_MISSIONS ? '#34d399' : '#a78bfa' },
        { label: 'Score', value: `${displayScore}`, accent: '#34d399' },
      ],
      statusHint: 'WASD: Drive • V: Switch Car • Space: Drift • Shift: Nitro • 1–4: Missions',
      touchControls: 'driftcity',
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
    let geometries = 0;
    let materials = 0;
    let activeObjects = 0;
    this.scene.traverse((o) => {
      activeObjects += 1;
      if (o instanceof THREE.Mesh) {
        geometries += 1;
        materials += Array.isArray(o.material) ? o.material.length : 1;
      }
    });
    return {
      moduleId: this.id,
      mounted: true,
      paused: this.paused,
      disposed: this.disposed,
      activeObjects,
      geometries,
      materials,
      notes: `Side Missions ${this.getCompletedCount()}/${TOTAL_MISSIONS}, Active M${this.activeMission}, Traffic ${this.trafficCars.length}, Buildings ${this.colliders.length}, Ramps ${this.ramps.length}`,
    };
  }

  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public dispose(): void {
    this.disposed = true;
    this.running = false;
    if (this.minimapCanvas && this.minimapCanvas.parentElement) {
      this.minimapCanvas.parentElement.removeChild(this.minimapCanvas);
    }
    this.minimapCanvas = null;
    this.minimapCtx = null;
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.ctx.canvas.removeEventListener('pointerdown', this.onPointerDown);

    this.texturesToDispose.forEach((t) => t.dispose());
    this.texturesToDispose = [];

    const disposedGeo = new Set<THREE.BufferGeometry>();
    const disposedMat = new Set<THREE.Material>();
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        if (!disposedGeo.has(obj.geometry)) {
          disposedGeo.add(obj.geometry);
          obj.geometry.dispose();
        }
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (!disposedMat.has(m)) {
            disposedMat.add(m);
            m.dispose();
          }
        });
      }
    });
  }
}
