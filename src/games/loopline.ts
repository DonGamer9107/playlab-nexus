import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult } from '../types';

export interface GridPos { x: number; y: number }

export interface RoomDef {
  id: number;
  name: string;
  size: number;
  actionLimit: number;
  maxEchoes: number;
  parLoops: number;
  hint: string;
  start: GridPos;
  exit: GridPos;
  walls: GridPos[];
  switches: { id: string; pos: GridPos; color: number }[];
  gates: { pos: GridPos; requires: string[] }[];
  memory?: GridPos;
}

export const ROOMS: RoomDef[] = [
  {
    id: 1, name: 'First Step', size: 7, actionLimit: 10, maxEchoes: 1, parLoops: 1,
    hint: 'Step onto the exit tile to clear the room. Space waits 1 turn.',
    start: { x: 1, y: 5 }, exit: { x: 5, y: 1 },
    walls: [{ x: 3, y: 2 }, { x: 3, y: 3 }, { x: 3, y: 4 }],
    switches: [], gates: [],
  },
  {
    id: 2, name: 'Echo Anchor', size: 7, actionLimit: 8, maxEchoes: 1, parLoops: 2,
    hint: 'Walk onto the violet plate, then press E to spawn an echo holding it while you exit!',
    start: { x: 1, y: 5 }, exit: { x: 5, y: 1 },
    walls: [{ x: 4, y: 0 }, { x: 4, y: 2 }, { x: 5, y: 2 }, { x: 6, y: 2 }],
    switches: [{ id: 'A', pos: { x: 1, y: 1 }, color: 0xa78bfa }],
    gates: [{ pos: { x: 4, y: 1 }, requires: ['A'] }],
  },
  {
    id: 3, name: 'Dual Link', size: 7, actionLimit: 10, maxEchoes: 2, parLoops: 3,
    hint: 'Both plates must be held simultaneously to open the gate.',
    start: { x: 3, y: 6 }, exit: { x: 3, y: 0 },
    walls: [{ x: 0, y: 2 }, { x: 1, y: 2 }, { x: 2, y: 2 }, { x: 4, y: 2 }, { x: 5, y: 2 }, { x: 6, y: 2 }],
    switches: [
      { id: 'A', pos: { x: 1, y: 4 }, color: 0x22d3ee },
      { id: 'B', pos: { x: 5, y: 4 }, color: 0xa78bfa },
    ],
    gates: [{ pos: { x: 3, y: 2 }, requires: ['A', 'B'] }],
  },
  {
    id: 4, name: 'Wait & Pass', size: 7, actionLimit: 9, maxEchoes: 1, parLoops: 2,
    hint: 'Echo 1 reaches the plate, then press Space to wait there before ending the loop.',
    start: { x: 0, y: 3 }, exit: { x: 6, y: 3 },
    walls: [{ x: 4, y: 0 }, { x: 4, y: 1 }, { x: 4, y: 2 }, { x: 4, y: 4 }, { x: 4, y: 5 }, { x: 4, y: 6 }],
    switches: [{ id: 'A', pos: { x: 2, y: 1 }, color: 0x22d3ee }],
    gates: [{ pos: { x: 4, y: 3 }, requires: ['A'] }],
    memory: { x: 2, y: 5 },
  },
  {
    id: 5, name: 'Two Voices', size: 8, actionLimit: 10, maxEchoes: 2, parLoops: 3,
    hint: 'Record Echo 1 on the top plate, Echo 2 on the bottom plate, then dash right!',
    start: { x: 1, y: 4 }, exit: { x: 6, y: 4 },
    walls: [
      { x: 5, y: 0 }, { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 },
      { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 5, y: 7 },
    ],
    switches: [
      { id: 'A', pos: { x: 2, y: 1 }, color: 0x22d3ee },
      { id: 'B', pos: { x: 2, y: 6 }, color: 0xfbbf24 },
    ],
    gates: [{ pos: { x: 5, y: 4 }, requires: ['A', 'B'] }],
  },
  {
    id: 6, name: 'Memory Lane', size: 8, actionLimit: 14, maxEchoes: 2, parLoops: 2,
    hint: 'Grab the golden Memory Fragment on your run — either you or an echo can pass by it.',
    start: { x: 0, y: 6 }, exit: { x: 7, y: 1 },
    walls: [
      { x: 2, y: 2 }, { x: 2, y: 3 }, { x: 2, y: 4 }, { x: 2, y: 5 },
      { x: 5, y: 0 }, { x: 5, y: 2 }, { x: 5, y: 3 }, { x: 5, y: 4 },
      { x: 5, y: 5 }, { x: 5, y: 6 }, { x: 5, y: 7 },
    ],
    switches: [{ id: 'A', pos: { x: 1, y: 1 }, color: 0xa78bfa }],
    gates: [{ pos: { x: 5, y: 1 }, requires: ['A'] }],
    memory: { x: 3, y: 3 },
  },
  {
    id: 7, name: 'Relay Gates', size: 8, actionLimit: 12, maxEchoes: 2, parLoops: 3,
    hint: 'Plate A opens the inner gate so Echo 2 can reach Plate B and unlock the exit.',
    start: { x: 1, y: 6 }, exit: { x: 6, y: 1 },
    walls: [
      { x: 3, y: 0 }, { x: 3, y: 1 }, { x: 3, y: 2 }, { x: 3, y: 4 }, { x: 3, y: 5 }, { x: 3, y: 6 }, { x: 3, y: 7 },
      { x: 5, y: 0 }, { x: 5, y: 2 }, { x: 5, y: 3 },
    ],
    switches: [
      { id: 'A', pos: { x: 1, y: 2 }, color: 0x22d3ee },
      { id: 'B', pos: { x: 4, y: 6 }, color: 0xfbbf24 },
    ],
    gates: [
      { pos: { x: 3, y: 3 }, requires: ['A'] },
      { pos: { x: 5, y: 1 }, requires: ['B'] },
    ],
    memory: { x: 6, y: 6 },
  },
  {
    id: 8, name: 'Nexus Synthesis', size: 8, actionLimit: 16, maxEchoes: 2, parLoops: 3,
    hint: 'Final room: use both echoes efficiently to hold the twin locks while reaching the exit.',
    start: { x: 0, y: 7 }, exit: { x: 7, y: 0 },
    walls: [
      { x: 2, y: 5 }, { x: 3, y: 5 }, { x: 4, y: 5 },
      { x: 5, y: 1 }, { x: 5, y: 2 }, { x: 5, y: 3 },
      { x: 6, y: 1 }, { x: 7, y: 1 },
    ],
    switches: [
      { id: 'A', pos: { x: 1, y: 1 }, color: 0x22d3ee },
      { id: 'B', pos: { x: 6, y: 6 }, color: 0xa78bfa },
    ],
    gates: [
      { pos: { x: 5, y: 0 }, requires: ['A', 'B'] },
    ],
    memory: { x: 3, y: 2 },
  },
];

export class LooplineModule implements GameModule {
  public readonly id = 'loopline' as const;
  private ctx!: GameContext;
  private scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private boardGroup = new THREE.Group();
  private sanctuaryGroup = new THREE.Group();
  private obelisks: { mesh: THREE.Object3D; baseY: number; amp: number; speed: number; phase: number }[] = [];
  private waterMesh: THREE.Mesh | null = null;
  private waterMat: THREE.MeshStandardMaterial | null = null;

  private roomIndex = 0;
  private room!: RoomDef;
  private playerPos: GridPos = { x: 0, y: 0 };
  private echoes: GridPos[][] = [];
  private currentRoute: GridPos[] = [];
  private turn = 0;
  private totalLoops = 0;
  private totalMoves = 0;
  private memoryCollected = 0;
  private roomMemoryGot = false;
  private showHint = false;
  private hintsUsed = 0;

  private playerMesh!: THREE.Mesh;
  private playerTarget = new THREE.Vector3();
  private echoMeshes: THREE.Mesh[] = [];
  private echoTargets: THREE.Vector3[] = [];
  private switchVisuals = new Map<string, {
    mat: THREE.MeshStandardMaterial;
    halo: THREE.Mesh;
    haloMat: THREE.MeshBasicMaterial;
    active: boolean;
    phase: number;
  }>();
  private gateMeshes: { def: RoomDef['gates'][number]; mesh: THREE.Mesh; open: boolean }[] = [];
  private memoryMesh: THREE.Mesh | null = null;
  private exitMesh!: THREE.Mesh;

  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private time = 0;

  public create(context: GameContext): void {
    this.ctx = context;
    this.scene.background = new THREE.Color(0x82d0ff);
    this.scene.fog = new THREE.FogExp2(0xd7f0ff, 0.02);
    this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 140);

    const hemi = new THREE.HemisphereLight(0xbae6fd, 0xfde68a, 1.05);
    const key = new THREE.DirectionalLight(0xfff5da, 1.45);
    key.position.set(10, 18, 12);
    key.castShadow = true;
    const rim = new THREE.DirectionalLight(0x38bdf8, 0.5);
    rim.position.set(-10, 9, -8);
    this.scene.add(hemi, key, rim, this.sanctuaryGroup, this.boardGroup);
    this.buildSanctuary();

    this.loadRoom(0, true);
  }

  private buildSanctuary(): void {
    // Sparkling turquoise coastal water plane below the courtyard
    this.waterMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.18,
      roughness: 0.18,
      metalness: 0.18,
      transparent: true,
      opacity: 0.88,
    });
    this.waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), this.waterMat);
    this.waterMesh.rotation.x = -Math.PI / 2;
    this.waterMesh.position.y = -2.2;
    this.waterMesh.receiveShadow = true;
    this.sanctuaryGroup.add(this.waterMesh);

    const pillarConfigs = [
      { angle: 0.25, radius: 11.5, h: 9.0, w: 0.9, y: -1.8, speed: 0.45, amp: 0.18 },
      { angle: 0.85, radius: 14.0, h: 13.0, w: 1.15, y: -2.4, speed: 0.32, amp: 0.24 },
      { angle: 1.45, radius: 12.5, h: 7.5, w: 0.78, y: -1.4, speed: 0.52, amp: 0.15 },
      { angle: 2.05, radius: 15.5, h: 15.0, w: 1.3, y: -3.2, speed: 0.28, amp: 0.28 },
      { angle: 2.6, radius: 11.2, h: 8.5, w: 0.85, y: -1.6, speed: 0.48, amp: 0.17 },
      { angle: 3.18, radius: 14.8, h: 12.0, w: 1.1, y: -2.2, speed: 0.36, amp: 0.22 },
      { angle: 3.72, radius: 12.2, h: 10.0, w: 0.95, y: -1.9, speed: 0.42, amp: 0.2 },
      { angle: 4.25, radius: 16.0, h: 16.0, w: 1.4, y: -3.4, speed: 0.26, amp: 0.3 },
      { angle: 4.82, radius: 11.8, h: 8.0, w: 0.82, y: -1.5, speed: 0.5, amp: 0.16 },
      { angle: 5.38, radius: 13.6, h: 11.5, w: 1.05, y: -2.1, speed: 0.34, amp: 0.23 },
      { angle: 5.9, radius: 12.8, h: 9.5, w: 0.9, y: -1.8, speed: 0.46, amp: 0.18 },
      { angle: 0.55, radius: 17.5, h: 14.5, w: 1.25, y: -2.9, speed: 0.24, amp: 0.26 },
      { angle: 2.9, radius: 18.0, h: 17.0, w: 1.45, y: -3.8, speed: 0.22, amp: 0.32 },
      { angle: 5.1, radius: 17.0, h: 13.5, w: 1.2, y: -2.6, speed: 0.3, amp: 0.25 },
    ];

    pillarConfigs.forEach((cfg, idx) => {
      const group = new THREE.Group();
      const bodyGeo = new THREE.CylinderGeometry(cfg.w * 0.34, cfg.w * 0.62, cfg.h, 4);
      const bodyMat = new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? 0xf5f0e6 : 0xe8dfd1,
        emissive: 0xfef3c7,
        emissiveIntensity: 0.06,
        roughness: 0.62,
        metalness: 0.08,
        transparent: true,
        opacity: idx % 2 === 0 ? 0.92 : 0.84,
      });
      const body = new THREE.Mesh(bodyGeo, bodyMat);
      group.add(body);

      const capGeo = new THREE.OctahedronGeometry(cfg.w * 0.36, 0);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xd97706,
        emissiveIntensity: 0.35,
        roughness: 0.24,
        metalness: 0.72,
      });
      const cap = new THREE.Mesh(capGeo, capMat);
      cap.position.y = cfg.h * 0.5 + cfg.w * 0.55;
      group.add(cap);

      const x = Math.cos(cfg.angle) * cfg.radius;
      const z = Math.sin(cfg.angle) * cfg.radius;
      group.position.set(x, cfg.y, z);
      group.rotation.y = cfg.angle + Math.PI * 0.25;
      this.sanctuaryGroup.add(group);
      this.obelisks.push({
        mesh: group,
        baseY: cfg.y,
        amp: cfg.amp,
        speed: cfg.speed,
        phase: idx * 0.9,
      });
    });
  }

  private gridToWorld(p: GridPos): THREE.Vector3 {
    const off = (this.room.size - 1) * 0.5;
    return new THREE.Vector3(p.x - off, 0, p.y - off);
  }

  private loadRoom(index: number, resetEchoes: boolean): void {
    this.roomIndex = index;
    this.room = ROOMS[index];
    this.playerPos = { ...this.room.start };
    this.currentRoute = [{ ...this.room.start }];
    this.turn = 0;
    this.roomMemoryGot = false;
    this.showHint = false;
    if (resetEchoes) {
      this.echoes = [];
      this.totalLoops += 1;
    }

    // Clear board group
    while (this.boardGroup.children.length > 0) {
      const child = this.boardGroup.children[0];
      this.boardGroup.remove(child);
      if (child instanceof THREE.Mesh) {
        child.geometry.dispose();
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
    this.echoMeshes = [];
    this.echoTargets = [];
    this.switchVisuals.clear();
    this.gateMeshes = [];
    this.memoryMesh = null;

    // Build tiles — sunlit travertine & white-marble checkerboard
    for (let y = 0; y < this.room.size; y++) {
      for (let x = 0; x < this.room.size; x++) {
        const w = this.gridToWorld({ x, y });
        const tile = new THREE.Mesh(
          new THREE.BoxGeometry(0.94, 0.2, 0.94),
          new THREE.MeshStandardMaterial({
            color: (x + y) % 2 === 0 ? 0xf8fafc : 0xe2e8f0,
            roughness: 0.42,
            metalness: 0.08,
          })
        );
        tile.position.set(w.x, -0.1, w.z);
        tile.receiveShadow = true;
        this.boardGroup.add(tile);
      }
    }

    // Outer warm sandstone frame border
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(this.room.size + 0.42, 0.2, this.room.size + 0.42),
      new THREE.MeshStandardMaterial({
        color: 0xe7d3b3,
        emissive: 0xd97706,
        emissiveIntensity: 0.04,
        roughness: 0.65,
        metalness: 0.05,
      })
    );
    frame.position.y = -0.24;
    frame.receiveShadow = true;
    this.boardGroup.add(frame);

    // Slate-blue coastal walls for crisp figure-ground contrast
    this.room.walls.forEach((wp) => {
      const w = this.gridToWorld(wp);
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(0.9, 1.05, 0.9),
        new THREE.MeshStandardMaterial({
          color: (wp.x + wp.y) % 2 === 0 ? 0x3b82f6 : 0x1e3a8a,
          roughness: 0.38,
          metalness: 0.16,
        })
      );
      wall.position.set(w.x, 0.52, w.z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      this.boardGroup.add(wall);
    });

    // Switches + pulsing halo rings + glowing floor circuit traces to their linked gates
    this.room.switches.forEach((sw, swIdx) => {
      const w = this.gridToWorld(sw.pos);
      const mat = new THREE.MeshStandardMaterial({
        color: sw.color,
        emissive: sw.color,
        emissiveIntensity: 0.25,
        roughness: 0.28,
      });
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.44, 0.12, 20), mat);
      plate.position.set(w.x, 0.06, w.z);
      this.boardGroup.add(plate);

      const haloMat = new THREE.MeshBasicMaterial({
        color: sw.color,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const halo = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.62, 32), haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(w.x, 0.02, w.z);
      halo.visible = false;
      this.boardGroup.add(halo);

      this.switchVisuals.set(sw.id, { mat, halo, haloMat, active: false, phase: swIdx * 1.4 });

      // Visual circuit trace to every gate requiring this switch
      this.room.gates.forEach((gt) => {
        if (!gt.requires.includes(sw.id)) return;
        const gw = this.gridToWorld(gt.pos);
        const dir = gw.clone().sub(w);
        const len = dir.length();
        const trace = new THREE.Mesh(
          new THREE.BoxGeometry(0.08, 0.025, len),
          new THREE.MeshBasicMaterial({ color: sw.color, transparent: true, opacity: 0.62 })
        );
        trace.position.copy(w).addScaledVector(dir, 0.5);
        trace.position.y = 0.015;
        trace.rotation.y = Math.atan2(dir.x, dir.z);
        this.boardGroup.add(trace);
      });
    });

    // Gates
    this.room.gates.forEach((gt) => {
      const w = this.gridToWorld(gt.pos);
      const mesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.86, 1.2, 0.86),
        new THREE.MeshStandardMaterial({
          color: 0xf43f5e,
          emissive: 0xe11d48,
          emissiveIntensity: 0.45,
          transparent: true,
          opacity: 0.92,
        })
      );
      mesh.position.set(w.x, 0.6, w.z);
      this.boardGroup.add(mesh);
      this.gateMeshes.push({ def: gt, mesh, open: false });
    });

    // Exit portal tile
    const ex = this.gridToWorld(this.room.exit);
    this.exitMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.36, 0.08, 12, 28),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 1.3 })
    );
    this.exitMesh.rotation.x = Math.PI / 2;
    this.exitMesh.position.set(ex.x, 0.1, ex.z);
    this.boardGroup.add(this.exitMesh);

    // Optional memory fragment
    if (this.room.memory) {
      const mp = this.gridToWorld(this.room.memory);
      this.memoryMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.26, 0),
        new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.4 })
      );
      this.memoryMesh.position.set(mp.x, 0.52, mp.z);
      this.boardGroup.add(this.memoryMesh);
    }

    // Real player pawn
    const pw = this.gridToWorld(this.playerPos);
    this.playerMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.32, 0.82, 16),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 0.65, roughness: 0.25 })
    );
    this.playerMesh.position.set(pw.x, 0.41, pw.z);
    this.playerTarget.set(pw.x, 0.41, pw.z);
    this.playerMesh.castShadow = true;
    this.boardGroup.add(this.playerMesh);

    // Spawn echo pawns
    this.echoes.forEach((_route, idx) => {
      const ew = this.gridToWorld(this.room.start);
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.28, 0.72, 16),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0xc084fc : 0xfbbf24,
          emissive: idx === 0 ? 0x9333ea : 0xd97706,
          emissiveIntensity: 0.7,
          transparent: true,
          opacity: 0.58,
        })
      );
      mesh.position.set(ew.x, 0.36, ew.z);
      this.boardGroup.add(mesh);
      this.echoMeshes.push(mesh);
      this.echoTargets.push(new THREE.Vector3(ew.x, 0.36, ew.z));
    });

    // Camera framing
    const dist = this.room.size * 1.18;
    this.camera.position.set(0, dist * 0.92, dist * 0.78);
    this.camera.lookAt(0, 0, 0);

    this.evaluateSwitchesAndGates();
    this.pushHud();
  }

  private getEchoPosAt(echoIdx: number, step: number): GridPos {
    const route = this.echoes[echoIdx];
    if (!route || route.length === 0) return this.room.start;
    return route[Math.min(step, route.length - 1)];
  }

  private isBlocked(pos: GridPos): boolean {
    if (pos.x < 0 || pos.y < 0 || pos.x >= this.room.size || pos.y >= this.room.size) return true;
    if (this.room.walls.some((w) => w.x === pos.x && w.y === pos.y)) return true;
    if (this.gateMeshes.some((g) => !g.open && g.def.pos.x === pos.x && g.def.pos.y === pos.y)) return true;
    return false;
  }

  private evaluateSwitchesAndGates(): void {
    const activeIds = new Set<string>();
    const actors: GridPos[] = [this.playerPos, ...this.echoes.map((_, i) => this.getEchoPosAt(i, this.turn))];

    this.room.switches.forEach((sw) => {
      const pressed = actors.some((a) => a.x === sw.pos.x && a.y === sw.pos.y);
      if (pressed) activeIds.add(sw.id);
      const vis = this.switchVisuals.get(sw.id);
      if (vis) {
        vis.active = pressed;
        vis.mat.emissiveIntensity = pressed ? 1.8 : 0.2;
        if (pressed) vis.halo.visible = true;
      }
    });

    this.gateMeshes.forEach((g) => {
      const nowOpen = g.def.requires.every((id) => activeIds.has(id));
      if (nowOpen !== g.open) {
        g.open = nowOpen;
        this.ctx.audio.playGate();
      }
      if (!g.open) g.mesh.visible = true;
    });
  }

  private stepTurn(dx: number, dy: number): void {
    if (this.paused || this.completed || !this.running) return;
    if (this.turn >= this.room.actionLimit) {
      this.ctx.audio.playInvalid();
      this.ctx.onNotify('Action limit reached! Press E to spawn an echo or R to reset.', 'warn');
      return;
    }

    const isWait = dx === 0 && dy === 0;
    const nextPos = { x: this.playerPos.x + dx, y: this.playerPos.y + dy };
    if (!isWait && this.isBlocked(nextPos)) {
      this.ctx.audio.playInvalid();
      return;
    }

    // 1. Advance turn counter & existing echoes
    this.turn += 1;
    this.totalMoves += 1;
    this.echoes.forEach((_route, i) => {
      const ep = this.getEchoPosAt(i, this.turn);
      const ew = this.gridToWorld(ep);
      if (this.echoTargets[i]) this.echoTargets[i].set(ew.x, 0.36, ew.z);
    });

    // 2. Apply real player move
    if (!isWait) this.playerPos = nextPos;
    this.currentRoute.push({ ...this.playerPos });
    const pw = this.gridToWorld(this.playerPos);
    this.playerTarget.set(pw.x, 0.41, pw.z);
    this.ctx.audio.playStep();

    // 3. Optional memory fragment check
    if (this.room.memory && !this.roomMemoryGot && this.memoryMesh) {
      const actors: GridPos[] = [this.playerPos, ...this.echoes.map((_, i) => this.getEchoPosAt(i, this.turn))];
      if (actors.some((a) => a.x === this.room.memory!.x && a.y === this.room.memory!.y)) {
        this.roomMemoryGot = true;
        this.memoryCollected += 1;
        this.memoryMesh.visible = false;
        this.ctx.audio.playPickup();
        this.ctx.onNotify('Memory Fragment captured!', 'success');
      }
    }

    // 4. Switches & gates
    this.evaluateSwitchesAndGates();

    // 5. Real-player-only victory check
    if (this.playerPos.x === this.room.exit.x && this.playerPos.y === this.room.exit.y) {
      if (this.roomIndex + 1 < ROOMS.length) {
        this.ctx.audio.playClear(2);
        this.ctx.onNotify(`Room ${this.room.id} cleared!`, 'success');
        this.loadRoom(this.roomIndex + 1, true);
      } else {
        this.finishTrial();
      }
      return;
    }

    this.pushHud();
  }

  private endLoopAndSpawnEcho(): void {
    if (this.paused || this.completed || !this.running) return;
    if (this.echoes.length >= this.room.maxEchoes) {
      // Replace oldest echo so player is never stuck
      this.echoes.shift();
    }
    this.echoes.push(this.currentRoute.map((p) => ({ ...p })));
    this.totalLoops += 1;
    this.ctx.audio.playPhase();
    this.ctx.onNotify(`Echo ${this.echoes.length} spawned! Your past route now replays.`, 'info');
    this.loadRoom(this.roomIndex, false);
  }

  public triggerAction(action: string): void {
    if (action === 'up') this.stepTurn(0, -1);
    else if (action === 'down') this.stepTurn(0, 1);
    else if (action === 'left') this.stepTurn(-1, 0);
    else if (action === 'right') this.stepTurn(1, 0);
    else if (action === 'wait') this.stepTurn(0, 0);
    else if (action === 'loop') this.endLoopAndSpawnEcho();
    else if (action === 'hint') {
      this.showHint = true;
      this.hintsUsed += 1;
      this.pushHud();
    } else if (action === 'undo') {
      this.loadRoom(this.roomIndex, true);
    }
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.paused || !this.running || this.completed || e.repeat) return;
    if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); this.stepTurn(0, -1); }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); this.stepTurn(0, 1); }
    else if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); this.stepTurn(-1, 0); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); this.stepTurn(1, 0); }
    else if (e.code === 'Space' || e.code === 'KeyF') { e.preventDefault(); this.stepTurn(0, 0); }
    else if (e.code === 'KeyE') this.endLoopAndSpawnEcho();
    else if (e.code === 'KeyZ' || e.code === 'KeyR') this.loadRoom(this.roomIndex, true);
    else if (e.code === 'KeyH') {
      this.showHint = !this.showHint;
      if (this.showHint) this.hintsUsed += 1;
      this.pushHud();
    }
  };

  private finishTrial(): void {
    this.completed = true;
    const score = Math.max(300, Math.round(1000 + this.memoryCollected * 100 - Math.max(0, this.totalLoops - 16) * 25 - this.hintsUsed * 20));
    const medal: Medal = this.totalLoops <= 19 ? 'gold' : this.totalLoops <= 26 ? 'silver' : 'bronze';
    const optionalObjectives: string[] = [];
    if (this.memoryCollected >= 4) optionalObjectives.push('All 4 Memory Fragments');
    if (this.hintsUsed === 0) optionalObjectives.push('No Hints Used');
    if (this.totalLoops <= 19) optionalObjectives.push('Par Loop Master');

    this.result = {
      attemptId: `loop-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      gameId: 'loopline',
      completed: true,
      score,
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.memoryCollected,
      collectiblesTotal: 4,
      loopsUsed: this.totalLoops,
      movesUsed: this.totalMoves,
      optionalObjectives,
      completedAt: Date.now(),
      summaryNote: `Cleared 8/8 rooms • ${this.totalLoops} loops • ${this.totalMoves} moves`,
    };
    this.ctx.audio.playVictory();
    this.ctx.onComplete(this.result);
  }

  public mount(): void {
    window.addEventListener('keydown', this.onKeyDown);
  }

  public start(): void {
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public pause(): void { this.paused = true; }
  public resume(): void { this.paused = false; }

  public restart(): void {
    this.totalLoops = 0;
    this.totalMoves = 0;
    this.memoryCollected = 0;
    this.hintsUsed = 0;
    this.elapsedMs = 0;
    this.completed = false;
    this.result = null;
    this.loadRoom(0, true);
    this.running = true;
    this.paused = false;
  }

  public update(dt: number): void {
    if (!this.running || this.paused) return;
    const safeDt = Math.min(dt, 0.1);
    this.time += safeDt;
    if (!this.completed) this.elapsedMs += safeDt * 1000;

    // Smooth player and echo movement toward resolved grid positions
    const moveLerp = 1 - Math.exp(-16 * safeDt);
    if (this.playerMesh) {
      this.playerMesh.position.lerp(this.playerTarget, moveLerp);
    }
    for (let i = 0; i < this.echoMeshes.length; i++) {
      if (this.echoTargets[i]) {
        this.echoMeshes[i].position.lerp(this.echoTargets[i], moveLerp);
      }
    }

    // Animate gates sliding smoothly down into / up out of the floor
    const gateLerp = 1 - Math.exp(-10 * safeDt);
    for (const g of this.gateMeshes) {
      const targetY = g.open ? -0.62 : 0.6;
      const targetOpacity = g.open ? 0.0 : 0.92;
      g.mesh.position.y += (targetY - g.mesh.position.y) * gateLerp;
      const mat = g.mesh.material as THREE.MeshStandardMaterial;
      mat.opacity += (targetOpacity - mat.opacity) * gateLerp;
      if (g.open && g.mesh.position.y <= -0.58 && mat.opacity <= 0.02) {
        g.mesh.visible = false;
      } else {
        g.mesh.visible = true;
      }
    }

    // Subtle pulsing ground halo rings under active pressure switches
    const haloLerp = 1 - Math.exp(-12 * safeDt);
    this.switchVisuals.forEach((vis) => {
      if (vis.active) {
        const pulse = Math.sin(this.time * 4.5 + vis.phase);
        const s = 1.0 + 0.14 * pulse;
        vis.halo.scale.set(s, s, 1);
        vis.haloMat.opacity += (0.42 + 0.24 * pulse - vis.haloMat.opacity) * haloLerp;
        vis.halo.visible = true;
      } else if (vis.halo.visible) {
        vis.haloMat.opacity += (0 - vis.haloMat.opacity) * haloLerp;
        const s = vis.halo.scale.x + (0.94 - vis.halo.scale.x) * haloLerp;
        vis.halo.scale.set(s, s, 1);
        if (vis.haloMat.opacity < 0.01) vis.halo.visible = false;
      }
    });

    // Ambient floating coastal monoliths & turquoise sea shimmer
    if (this.waterMesh && this.waterMat) {
      this.waterMesh.position.y = -2.2 + Math.sin(this.time * 0.9) * 0.08;
      this.waterMat.emissiveIntensity = 0.16 + Math.sin(this.time * 1.6) * 0.05;
    }
    for (const ob of this.obelisks) {
      ob.mesh.position.y = ob.baseY + Math.sin(this.time * ob.speed + ob.phase) * ob.amp;
      ob.mesh.rotation.y += safeDt * 0.025;
    }

    if (this.exitMesh) this.exitMesh.rotation.z += safeDt * 1.4;
    if (this.memoryMesh && this.memoryMesh.visible) {
      this.memoryMesh.rotation.y += safeDt * 2.0;
      this.memoryMesh.position.y = 0.52 + Math.sin(this.time * 3) * 0.1;
    }
  }

  private pushHud(): void {
    this.ctx.onHudUpdate({
      title: 'Loopline',
      objective: 'Hold switches with recorded echoes (E) and move your explorer to the green exit.',
      roomLabel: `Room ${this.room.id}/${ROOMS.length} — ${this.room.name}`,
      metrics: [
        { label: 'Actions', value: `${this.turn}/${this.room.actionLimit}`, accent: '#22d3ee' },
        { label: 'Echoes', value: `${this.echoes.length}/${this.room.maxEchoes}`, accent: '#c084fc' },
        { label: 'Loops', value: `${this.totalLoops}` },
        { label: 'Memory', value: `${this.memoryCollected}/4`, accent: '#fde047' },
      ],
      statusHint: 'WASD: Move • Space: Wait • E: Spawn Echo • H: Hint • R: Reset',
      hintText: this.showHint ? this.room.hint : undefined,
      touchControls: 'loopline',
    });
  }

  public getScene(): THREE.Scene { return this.scene; }
  public getCamera(): THREE.PerspectiveCamera { return this.camera; }
  public getResult(): TrialResult | null { return this.result; }
  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    this.sanctuaryGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
