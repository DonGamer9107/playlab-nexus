import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult } from '../types';
import { createCubeFaceTexture } from '../services/textures';

export interface Cell3 { x: number; y: number; z: number }

export interface PieceShape {
  name: string;
  color: number;
  cells: Cell3[];
}

export const BOARD_W = 4;
export const BOARD_D = 4;
export const BOARD_H = 7;
export const TARGET_LAYERS = 5;

export const POLYCUBES: PieceShape[] = [
  { name: 'Slab 2×2', color: 0x22d3ee, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }, { x: 1, y: 0, z: 1 }] },
  { name: 'Bar 3', color: 0xa78bfa, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }] },
  { name: 'Corner L', color: 0xfbbf24, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 0, y: 0, z: 1 }] },
  { name: 'Bar 4', color: 0x34d399, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }, { x: 3, y: 0, z: 0 }] },
  { name: 'Triad T', color: 0xfb7185, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 2, y: 0, z: 0 }, { x: 1, y: 0, z: 1 }] },
  { name: 'Core Duo', color: 0x38bdf8, cells: [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }] },
  { name: 'Tower 2', color: 0xc084fc, cells: [{ x: 0, y: 0, z: 0 }, { x: 0, y: 1, z: 0 }, { x: 1, y: 0, z: 0 }] },
];

// Fixed teachable tutorial sequence first, then pseudo-random curated pieces
const TUTORIAL_INDICES = [0, 0, 0, 0, 3, 1, 2, 0];

export function normalizeCells(cells: Cell3[]): Cell3[] {
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  for (const c of cells) {
    if (c.x < minX) minX = c.x;
    if (c.y < minY) minY = c.y;
    if (c.z < minZ) minZ = c.z;
  }
  return cells.map((c) => ({ x: c.x - minX, y: c.y - minY, z: c.z - minZ }));
}

export function rotateCells(cells: Cell3[], axis: 'x' | 'y' | 'z'): Cell3[] {
  const rotated = cells.map(({ x, y, z }) => {
    if (axis === 'y') return { x: -z, y, z: x };
    if (axis === 'x') return { x, y: -z, z: y };
    return { x: -y, y: x, z };
  });
  return normalizeCells(rotated);
}

const PARTICLE_POOL_SIZE = 72;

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

export class CubeStackModule implements GameModule {
  public readonly id = 'cubestack' as const;
  private ctx!: GameContext;
  private scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private cellGroup = new THREE.Group();
  private activeGroup = new THREE.Group();
  private ghostGroup = new THREE.Group();
  private particleGroup = new THREE.Group();

  private floorRing!: THREE.Mesh;
  private floorRingMat!: THREE.MeshBasicMaterial;
  private tickRingLines: THREE.LineLoop[] = [];
  private particleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
  private particles: PooledParticle[] = [];
  private pulseTime = 0;

  private grid: (number | null)[][][] = [];
  private activeShape!: PieceShape;
  private activeCells: Cell3[] = [];
  private activeOrigin: Cell3 = { x: 1, y: 5, z: 1 };
  private nextIndex = 0;
  private pieceCounter = 0;

  private score = 0;
  private layersCleared = 0;
  private combo = 0;
  private dropTimer = 0;
  private dropInterval = 1.15;
  private elapsedMs = 0;
  private orbitAngle = Math.PI * 0.25;
  private orbitPitch = 0.56;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;

  private running = false;
  private paused = false;
  private completed = false;
  private gameOver = false;
  private result: TrialResult | null = null;
  private flashTimer = 0;
  private cubeFaceTex: THREE.CanvasTexture = createCubeFaceTexture();

  public create(context: GameContext): void {
    this.ctx = context;
    this.scene.background = new THREE.Color(0x9ad8ff);
    this.scene.fog = new THREE.FogExp2(0xdcf2ff, 0.015);
    this.camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0xfef3c7, 1.15);
    const key = new THREE.DirectionalLight(0xfff5db, 1.55);
    key.position.set(10, 18, 12);
    const rim = new THREE.DirectionalLight(0x7dd3fc, 0.75);
    rim.position.set(-10, 10, -10);
    this.scene.add(hemi, key, rim);

    // Sunlit white-marble / pearl pedestal floor
    const floor = new THREE.Mesh(
      new THREE.BoxGeometry(BOARD_W + 0.35, 0.24, BOARD_D + 0.35),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.28, metalness: 0.12 })
    );
    floor.position.set(0, -0.14, 0);
    this.scene.add(floor);

    // Crisp slate-blue wireframe chamber bounds + corner frame pillars + height ticks
    const chamberEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(BOARD_W, BOARD_H, BOARD_D));
    const chamberLines = new THREE.LineSegments(
      chamberEdges,
      new THREE.LineBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.72 })
    );
    chamberLines.position.set(0, BOARD_H * 0.5, 0);
    this.scene.add(chamberLines);

    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.18, metalness: 0.45, roughness: 0.28 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.12, BOARD_H + 0.1, 0.12), pillarMat);
      p.position.set(sx * (BOARD_W * 0.5 + 0.06), BOARD_H * 0.5, sz * (BOARD_D * 0.5 + 0.06));
      this.scene.add(p);
    });

    // Subtle horizontal layer tick rings on chamber exterior (y = 1..6)
    const tickHW = BOARD_W * 0.5 + 0.04;
    const tickHD = BOARD_D * 0.5 + 0.04;
    for (let y = 1; y < BOARD_H; y++) {
      const pts = [
        new THREE.Vector3(-tickHW, y, -tickHD),
        new THREE.Vector3(tickHW, y, -tickHD),
        new THREE.Vector3(tickHW, y, tickHD),
        new THREE.Vector3(-tickHW, y, tickHD),
      ];
      const tickGeo = new THREE.BufferGeometry().setFromPoints(pts);
      const tickMat = new THREE.LineBasicMaterial({
        color: y === 3 || y === 4 ? 0x0369a1 : 0x0284c7,
        transparent: true,
        opacity: y === 3 || y === 4 ? 0.36 : 0.22,
        depthWrite: false,
      });
      const ring = new THREE.LineLoop(tickGeo, tickMat);
      this.tickRingLines.push(ring);
      this.scene.add(ring);
    }

    // Crisp pulsing turquoise studio-pedestal ring around the floor perimeter
    const floorRingGeo = new THREE.RingGeometry(3.2, 3.31, 64);
    this.floorRingMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    this.floorRing = new THREE.Mesh(floorRingGeo, this.floorRingMat);
    this.floorRing.rotation.x = -Math.PI * 0.5;
    this.floorRing.position.set(0, -0.22, 0);
    this.scene.add(this.floorRing);

    // Pre-allocate pooled particle burst meshes for layer clears
    for (let i = 0; i < PARTICLE_POOL_SIZE; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x0891b2,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.particleGroup.add(mesh);
      this.particles.push({ mesh, mat, vx: 0, vy: 0, vz: 0, life: 0, maxLife: 0.6, active: false });
    }

    // Grid lines on marble base
    const gridHelper = new THREE.GridHelper(BOARD_W, BOARD_W, 0x0284c7, 0x94a3b8);
    gridHelper.position.y = 0.01;
    this.scene.add(gridHelper);

    this.scene.add(this.cellGroup, this.ghostGroup, this.activeGroup, this.particleGroup);
    this.resetGame();
  }

  private createEmptyGrid(): (number | null)[][][] {
    const g: (number | null)[][][] = [];
    for (let y = 0; y < BOARD_H; y++) {
      const layer: (number | null)[][] = [];
      for (let z = 0; z < BOARD_D; z++) {
        layer.push(new Array<number | null>(BOARD_W).fill(null));
      }
      g.push(layer);
    }
    return g;
  }

  private pickNextIndex(): number {
    if (this.pieceCounter < TUTORIAL_INDICES.length) {
      return TUTORIAL_INDICES[this.pieceCounter];
    }
    return Math.floor(Math.random() * POLYCUBES.length);
  }

  private cellToWorld(c: Cell3): THREE.Vector3 {
    return new THREE.Vector3(c.x - BOARD_W * 0.5 + 0.5, c.y + 0.5, c.z - BOARD_D * 0.5 + 0.5);
  }

  private canPlace(cells: Cell3[], origin: Cell3): boolean {
    for (const c of cells) {
      const x = origin.x + c.x;
      const y = origin.y + c.y;
      const z = origin.z + c.z;
      if (x < 0 || x >= BOARD_W || z < 0 || z >= BOARD_D || y < 0 || y >= BOARD_H) return false;
      if (this.grid[y][z][x] !== null) return false;
    }
    return true;
  }

  private spawnPiece(): void {
    const idx = this.nextIndex;
    this.pieceCounter += 1;
    this.nextIndex = this.pickNextIndex();
    this.activeShape = POLYCUBES[idx];
    this.activeCells = normalizeCells(this.activeShape.cells.map((c) => ({ ...c })));
    const maxY = Math.max(...this.activeCells.map((c) => c.y));
    const startOrigin: Cell3 = { x: 1, y: BOARD_H - 1 - maxY, z: 1 };

    if (!this.canPlace(this.activeCells, startOrigin)) {
      // Check any legal X/Z spawn position at top before ending
      let found = false;
      for (let z = 0; z < BOARD_D && !found; z++) {
        for (let x = 0; x < BOARD_W && !found; x++) {
          const test = { x, y: BOARD_H - 1 - maxY, z };
          if (this.canPlace(this.activeCells, test)) {
            this.activeOrigin = test;
            found = true;
          }
        }
      }
      if (!found) {
        this.endGame();
        return;
      }
    } else {
      this.activeOrigin = startOrigin;
    }
    this.rebuildVisuals();
  }

  private tryMove(dx: number, dy: number, dz: number): boolean {
    const test = { x: this.activeOrigin.x + dx, y: this.activeOrigin.y + dy, z: this.activeOrigin.z + dz };
    if (!this.canPlace(this.activeCells, test)) return false;
    this.activeOrigin = test;
    this.rebuildVisuals();
    return true;
  }

  private tryRotate(axis: 'x' | 'y' | 'z'): void {
    const rot = rotateCells(this.activeCells, axis);
    // Small wall-kick offsets for forgiving feel
    const kicks: Cell3[] = [
      { x: 0, y: 0, z: 0 }, { x: -1, y: 0, z: 0 }, { x: 1, y: 0, z: 0 },
      { x: 0, y: 0, z: -1 }, { x: 0, y: 0, z: 1 }, { x: 0, y: -1, z: 0 },
    ];
    for (const k of kicks) {
      const origin = { x: this.activeOrigin.x + k.x, y: this.activeOrigin.y + k.y, z: this.activeOrigin.z + k.z };
      if (this.canPlace(rot, origin)) {
        this.activeCells = rot;
        this.activeOrigin = origin;
        this.ctx.audio.playStep();
        this.rebuildVisuals();
        return;
      }
    }
    this.ctx.audio.playInvalid();
  }

  private getGhostY(): number {
    let gy = this.activeOrigin.y;
    while (this.canPlace(this.activeCells, { x: this.activeOrigin.x, y: gy - 1, z: this.activeOrigin.z })) {
      gy -= 1;
    }
    return gy;
  }

  private lockPiece(): void {
    for (const c of this.activeCells) {
      const x = this.activeOrigin.x + c.x;
      const y = this.activeOrigin.y + c.y;
      const z = this.activeOrigin.z + c.z;
      if (y >= 0 && y < BOARD_H) this.grid[y][z][x] = this.activeShape.color;
    }
    this.score += this.activeCells.length * 10;
    this.ctx.audio.playDrop();

    // Detect complete horizontal layers
    const keptLayers: (number | null)[][][] = [];
    const clearedSamples: { y: number; color: number }[] = [];
    let clearedNow = 0;
    for (let y = 0; y < BOARD_H; y++) {
      let full = true;
      for (let z = 0; z < BOARD_D && full; z++) {
        for (let x = 0; x < BOARD_W && full; x++) {
          if (this.grid[y][z][x] === null) full = false;
        }
      }
      if (full) {
        clearedNow += 1;
        clearedSamples.push({ y, color: this.grid[y][0][0] ?? 0x38bdf8 });
      } else keptLayers.push(this.grid[y]);
    }

    if (clearedNow > 0) {
      if (!this.ctx.getSettings().reducedMotion) {
        this.spawnClearBurst(clearedSamples);
      }
      while (keptLayers.length < BOARD_H) {
        const empty: (number | null)[][] = [];
        for (let z = 0; z < BOARD_D; z++) empty.push(new Array<number | null>(BOARD_W).fill(null));
        keptLayers.push(empty);
      }
      this.grid = keptLayers;
      this.layersCleared += clearedNow;
      this.combo += 1;
      const bonus = clearedNow * clearedNow * 220 + this.combo * 50;
      this.score += bonus;
      this.flashTimer = 0.25;
      this.dropInterval = Math.max(0.55, 1.15 - this.layersCleared * 0.06);
      this.ctx.audio.playClear(clearedNow);
      this.ctx.onNotify(
        clearedNow > 1 ? `DOUBLE+ CLEAR ×${clearedNow}! +${bonus}` : `Layer cleared! +${bonus}`,
        'success'
      );

      if (this.layersCleared >= TARGET_LAYERS && !this.completed) {
        this.finishSuccess();
        return;
      }
    } else {
      this.combo = 0;
    }

    this.spawnPiece();
    this.pushHud();
  }

  private hardDrop(): void {
    const gy = this.getGhostY();
    this.score += Math.max(0, (this.activeOrigin.y - gy) * 6);
    this.activeOrigin.y = gy;
    this.lockPiece();
  }

  private spawnClearBurst(clearedLayers: { y: number; color: number }[]): void {
    const perLayer = Math.max(8, Math.floor(PARTICLE_POOL_SIZE / Math.max(1, clearedLayers.length)));
    let cursor = 0;
    for (const layer of clearedLayers) {
      const worldY = layer.y + 0.5;
      for (let i = 0; i < perLayer; i++) {
        let p: PooledParticle | null = null;
        for (let j = 0; j < PARTICLE_POOL_SIZE; j++) {
          const idx = (cursor + j) % PARTICLE_POOL_SIZE;
          if (!this.particles[idx].active) {
            p = this.particles[idx];
            cursor = (idx + 1) % PARTICLE_POOL_SIZE;
            break;
          }
        }
        if (!p) return;

        const angle = (i / perLayer) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const radius = BOARD_W * 0.48 + Math.random() * 0.25;
        const speed = 2.6 + Math.random() * 2.8;
        p.mesh.position.set(Math.cos(angle) * radius, worldY + (Math.random() - 0.5) * 0.3, Math.sin(angle) * radius);
        p.mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
        p.mesh.scale.setScalar(0.85 + Math.random() * 0.45);
        p.mat.color.setHex(i % 3 === 0 ? 0xfbbf24 : layer.color);
        p.mat.opacity = 0.95;
        p.vx = Math.cos(angle) * speed;
        p.vy = 1.4 + Math.random() * 2.4;
        p.vz = Math.sin(angle) * speed;
        p.maxLife = 0.52 + Math.random() * 0.28;
        p.life = p.maxLife;
        p.active = true;
        p.mesh.visible = true;
      }
    }
  }

  private resetParticles(): void {
    for (const p of this.particles) {
      p.active = false;
      p.life = 0;
      p.mat.opacity = 0;
      p.mesh.visible = false;
    }
  }

  private clearGroup(g: THREE.Group): void {
    while (g.children.length > 0) {
      const m = g.children[0];
      g.remove(m);
      if (m instanceof THREE.Mesh || m instanceof THREE.LineSegments || m instanceof THREE.LineLoop) {
        m.geometry.dispose();
        if (Array.isArray(m.material)) m.material.forEach((mat) => mat.dispose());
        else m.material.dispose();
      }
    }
  }

  private rebuildVisuals(): void {
    this.clearGroup(this.cellGroup);
    this.clearGroup(this.activeGroup);
    this.clearGroup(this.ghostGroup);

    // Settled cells
    const boxGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    for (let y = 0; y < BOARD_H; y++) {
      for (let z = 0; z < BOARD_D; z++) {
        for (let x = 0; x < BOARD_W; x++) {
          const col = this.grid[y][z][x];
          if (col === null) continue;
          const m = new THREE.Mesh(
            boxGeo.clone(),
            new THREE.MeshStandardMaterial({
              map: this.cubeFaceTex,
              color: col,
              emissive: col,
              emissiveIntensity: this.flashTimer > 0 ? 0.72 : 0.08,
              roughness: 0.2,
              metalness: 0.22,
            })
          );
          m.position.copy(this.cellToWorld({ x, y, z }));
          this.cellGroup.add(m);
        }
      }
    }
    boxGeo.dispose();

    // Active piece & crisp daylight ghost
    if (!this.gameOver && !this.completed) {
      const ghostY = this.getGhostY();
      const ghostEdgeColor = new THREE.Color(this.activeShape.color).multiplyScalar(0.68);
      for (const c of this.activeCells) {
        const am = new THREE.Mesh(
          new THREE.BoxGeometry(0.93, 0.93, 0.93),
          new THREE.MeshStandardMaterial({
            map: this.cubeFaceTex,
            color: this.activeShape.color,
            emissive: this.activeShape.color,
            emissiveIntensity: 0.16,
            roughness: 0.16,
            metalness: 0.25,
          })
        );
        am.position.copy(this.cellToWorld({ x: this.activeOrigin.x + c.x, y: this.activeOrigin.y + c.y, z: this.activeOrigin.z + c.z }));
        this.activeGroup.add(am);

        const pos = this.cellToWorld({ x: this.activeOrigin.x + c.x, y: ghostY + c.y, z: this.activeOrigin.z + c.z });

        const ghostFill = new THREE.Mesh(
          new THREE.BoxGeometry(0.88, 0.88, 0.88),
          new THREE.MeshBasicMaterial({
            color: this.activeShape.color,
            transparent: true,
            opacity: 0.18,
            depthWrite: false,
          })
        );
        ghostFill.position.copy(pos);
        this.ghostGroup.add(ghostFill);

        const ghostBaseGeo = new THREE.BoxGeometry(0.91, 0.91, 0.91);
        const ghostEdgesGeo = new THREE.EdgesGeometry(ghostBaseGeo);
        ghostBaseGeo.dispose();
        const ghostOutline = new THREE.LineSegments(
          ghostEdgesGeo,
          new THREE.LineBasicMaterial({
            color: ghostEdgeColor,
            transparent: true,
            opacity: 0.92,
            depthWrite: false,
          })
        );
        ghostOutline.position.copy(pos);
        this.ghostGroup.add(ghostOutline);
      }
    }
  }

  private resetGame(): void {
    this.grid = this.createEmptyGrid();
    this.score = 0;
    this.layersCleared = 0;
    this.combo = 0;
    this.pieceCounter = 0;
    this.dropTimer = 0;
    this.dropInterval = 1.15;
    this.elapsedMs = 0;
    this.completed = false;
    this.gameOver = false;
    this.result = null;
    this.flashTimer = 0;
    this.resetParticles();
    this.nextIndex = this.pickNextIndex();
    this.spawnPiece();
    this.updateCamera();
  }

  private finishSuccess(): void {
    this.completed = true;
    const medal: Medal = this.score >= 1400 ? 'gold' : this.score >= 900 ? 'silver' : 'bronze';
    const optionalObjectives: string[] = [];
    if (this.combo >= 2) optionalObjectives.push('Combo Chain');
    if (this.score >= 1400) optionalObjectives.push('Gold Score Target');
    this.result = {
      attemptId: `cube-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      gameId: 'cubestack',
      completed: true,
      score: this.score,
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.layersCleared,
      collectiblesTotal: TARGET_LAYERS,
      layersCleared: this.layersCleared,
      optionalObjectives,
      completedAt: Date.now(),
      summaryNote: `Cleared ${this.layersCleared} layers • Score ${this.score}`,
    };
    this.rebuildVisuals();
    this.ctx.audio.playVictory();
    this.ctx.onComplete(this.result);
  }

  private endGame(): void {
    this.gameOver = true;
    this.result = {
      attemptId: `cube-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      gameId: 'cubestack',
      completed: false,
      score: this.score,
      durationMs: Math.round(this.elapsedMs),
      medal: 'none',
      collectiblesFound: this.layersCleared,
      collectiblesTotal: TARGET_LAYERS,
      layersCleared: this.layersCleared,
      optionalObjectives: [],
      completedAt: Date.now(),
      summaryNote: `Chamber full • ${this.layersCleared}/${TARGET_LAYERS} layers cleared`,
    };
    this.rebuildVisuals();
    this.ctx.audio.playInvalid();
    this.ctx.onComplete(this.result);
  }

  public triggerAction(action: string): void {
    if (this.paused || this.completed || this.gameOver) return;
    if (action === 'left') this.tryMove(-1, 0, 0);
    else if (action === 'right') this.tryMove(1, 0, 0);
    else if (action === 'back') this.tryMove(0, 0, -1);
    else if (action === 'forward') this.tryMove(0, 0, 1);
    else if (action === 'rotY') this.tryRotate('y');
    else if (action === 'rotX') this.tryRotate('x');
    else if (action === 'rotZ') this.tryRotate('z');
    else if (action === 'drop') this.hardDrop();
    else if (action === 'soft') { if (!this.tryMove(0, -1, 0)) this.lockPiece(); }
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.paused || !this.running || this.completed || this.gameOver) return;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); this.tryMove(-1, 0, 0); }
    else if (e.code === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); this.tryMove(1, 0, 0); }
    else if (e.code === 'ArrowUp' || e.code === 'KeyW') { e.preventDefault(); this.tryMove(0, 0, -1); }
    else if (e.code === 'ArrowDown' || e.code === 'KeyS') { e.preventDefault(); this.tryMove(0, 0, 1); }
    else if (e.code === 'KeyQ' || e.code === 'KeyE') { if (!e.repeat) this.tryRotate('y'); }
    else if (e.code === 'KeyZ') { if (!e.repeat) this.tryRotate('x'); }
    else if (e.code === 'KeyX') { if (!e.repeat) this.tryRotate('z'); }
    else if (e.code === 'KeyC') { if (!this.tryMove(0, -1, 0)) this.lockPiece(); }
    else if (e.code === 'Space' && !e.repeat) { e.preventDefault(); this.hardDrop(); }
    else if (e.code === 'KeyR' && !e.repeat) this.restart();
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (this.paused || !this.running) return;
    this.dragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging) return;
    this.orbitAngle -= (e.clientX - this.lastX) * 0.008;
    this.orbitPitch = THREE.MathUtils.clamp(this.orbitPitch + (e.clientY - this.lastY) * 0.006, 0.25, 1.2);
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.updateCamera();
  };

  private onPointerUp = (): void => { this.dragging = false; };

  private updateCamera(): void {
    const dist = 12.2;
    this.camera.position.set(
      Math.sin(this.orbitAngle) * Math.cos(this.orbitPitch) * dist,
      2.8 + Math.sin(this.orbitPitch) * dist,
      Math.cos(this.orbitAngle) * Math.cos(this.orbitPitch) * dist
    );
    this.camera.lookAt(0, 2.7, 0);
  }

  public mount(): void {
    window.addEventListener('keydown', this.onKeyDown);
    this.ctx.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
  }

  public start(): void {
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public pause(): void { this.paused = true; this.dragging = false; }
  public resume(): void { this.paused = false; }

  public restart(): void {
    this.resetGame();
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public update(dt: number): void {
    if (!this.running || this.paused) return;

    const reducedMotion = this.ctx.getSettings().reducedMotion;

    // Subtle pulsing turquoise studio-pedestal ring around floor perimeter
    if (reducedMotion) {
      this.floorRingMat.opacity = 0.52;
      this.floorRing.scale.setScalar(1);
    } else {
      this.pulseTime += dt;
      const pulse = Math.sin(this.pulseTime * 2.2);
      this.floorRingMat.opacity = 0.48 + pulse * 0.16;
      this.floorRing.scale.setScalar(1 + pulse * 0.016);
    }

    // Update pooled layer-clear burst particles
    for (const p of this.particles) {
      if (!p.active) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.active = false;
        p.mesh.visible = false;
        p.mat.opacity = 0;
        continue;
      }
      const ratio = p.life / p.maxLife;
      p.vy -= 6.5 * dt;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += 4.2 * dt;
      p.mesh.rotation.y += 3.6 * dt;
      p.mesh.scale.setScalar(Math.max(0.15, ratio));
      p.mat.opacity = ratio * 0.95;
    }

    if (this.completed || this.gameOver) return;
    this.elapsedMs += dt * 1000;
    if (this.flashTimer > 0) {
      this.flashTimer = Math.max(0, this.flashTimer - dt);
      if (this.flashTimer === 0) this.rebuildVisuals();
    }
    this.dropTimer += dt;
    if (this.dropTimer >= this.dropInterval) {
      this.dropTimer = 0;
      if (!this.tryMove(0, -1, 0)) {
        this.lockPiece();
      }
    }
  }

  private pushHud(): void {
    this.ctx.onHudUpdate({
      title: 'Cube Stack',
      objective: `Fill complete 4×4 horizontal layers to clear ${TARGET_LAYERS} layers.`,
      metrics: [
        { label: 'Score', value: `${this.score}`, accent: '#fbbf24' },
        { label: 'Layers', value: `${this.layersCleared}/${TARGET_LAYERS}`, accent: '#34d399' },
        { label: 'Next', value: POLYCUBES[this.nextIndex].name, accent: '#22d3ee' },
      ],
      statusHint: 'Arrows/WASD: Move • Q/E: Rot Y • Z/X: Rot X/Z • Space: Drop',
      touchControls: 'cubestack',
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
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.clearGroup(this.cellGroup);
    this.clearGroup(this.activeGroup);
    this.clearGroup(this.ghostGroup);
    for (const p of this.particles) {
      p.mat.dispose();
    }
    this.particles = [];
    this.particleGeo.dispose();
    this.floorRing.geometry.dispose();
    this.floorRingMat.dispose();
    for (const ring of this.tickRingLines) {
      ring.geometry.dispose();
      (ring.material as THREE.Material).dispose();
    }
    this.tickRingLines = [];
  }
}
