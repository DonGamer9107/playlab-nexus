import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';
import { ExplorerAvatar } from '../hub/nexusHub';
import { createMetalPanelTexture, createPhaseTexture } from '../services/textures';

type Phase = 'A' | 'B';

interface PlatformDef {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  size: THREE.Vector3;
  kind: 'static' | 'moving' | 'phaseA' | 'phaseB' | 'finish';
  moveAxis?: 'x' | 'y' | 'z';
  moveAmp?: number;
  moveSpeed?: number;
  movePhase?: number;
  checkpointIndex?: number;
  prevPos: THREE.Vector3;
  mat: THREE.MeshStandardMaterial;
}

interface ShardDef {
  mesh: THREE.Mesh;
  collected: boolean;
  baseY: number;
}

interface BurstParticle {
  mesh: THREE.Mesh;
  mat: THREE.MeshBasicMaterial;
  vel: THREE.Vector3;
  life: number;
  maxLife: number;
  gravity: number;
  baseScale: number;
}

export class SkyboundCircuitModule implements GameModule {
  public readonly id = 'skybound' as const;
  private ctx!: GameContext;
  private scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: ExplorerAvatar;

  private platforms: PlatformDef[] = [];
  private shards: ShardDef[] = [];
  private beaconMesh!: THREE.Mesh;
  private beaconRing!: THREE.Mesh;
  private beaconBeamCore!: THREE.Mesh;
  private beaconBeamHalo!: THREE.Mesh;
  private oceanMesh!: THREE.Mesh;
  private cloudGroups: { group: THREE.Group; baseY: number; phase: number; speed: number }[] = [];
  private movingCornerMats: THREE.MeshStandardMaterial[] = [];
  private checkpointMats: THREE.MeshStandardMaterial[] = [];
  private particlePool: BurstParticle[] = [];
  private particleGeo!: THREE.BoxGeometry;
  private readonly baseFov = 62;
  private readonly dashFov = 70;

  private keys = new Set<string>();
  private playerPos = new THREE.Vector3(0, 0.2, 0);
  private playerVel = new THREE.Vector3(0, 0, 0);
  private yaw = 0; // faces -Z
  private pitch = 0.26;
  private dragging = false;
  private lastPX = 0;
  private lastPY = 0;

  private grounded = false;
  private standingPlatform: PlatformDef | null = null;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private dashTimer = 0;
  private dashCooldown = 0;
  private dashDir = new THREE.Vector3(0, 0, -1);

  private phase: Phase = 'A';
  private phaseWarnTimer = 0;
  private pendingPhase: Phase | null = null;

  private checkpointPos = new THREE.Vector3(0, 0.4, 0);
  private maxCheckpoint = 0;
  private falls = 0;
  private shardsCollected = 0;
  private dashUsed = false;
  private elapsedMs = 0;
  private running = false;
  private paused = false;
  private completed = false;
  private disposed = false;
  private result: TrialResult | null = null;
  private time = 0;
  private hudTimer = 0;
  private diagnosticsEnabled = false;
  private touchMove = { x: 0, y: 0 };

  public create(context: GameContext): void {
    this.ctx = context;
    // Bright golden-hour coastal daylight sky & sunlit horizon fog
    this.scene.background = new THREE.Color(0x6ec6ff);
    this.scene.fog = new THREE.FogExp2(0xc8ecff, 0.0072);
    this.camera = new THREE.PerspectiveCamera(this.baseFov, window.innerWidth / window.innerHeight, 0.1, 260);

    const hemi = new THREE.HemisphereLight(0xbae6fd, 0xfde68a, 1.15);
    const sun = new THREE.DirectionalLight(0xfff2cf, 1.85);
    sun.position.set(22, 36, 14);
    sun.castShadow = true;
    const skyRim = new THREE.DirectionalLight(0x7dd3fc, 0.45);
    skyRim.position.set(-18, 12, -45);
    this.scene.add(hemi, sun, skyRim);

    // Sparkling turquoise coastal ocean plane far below
    this.oceanMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(380, 380, 1, 1),
      new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0e7490,
        emissiveIntensity: 0.22,
        roughness: 0.18,
        metalness: 0.35,
      })
    );
    this.oceanMesh.rotation.x = -Math.PI / 2;
    this.oceanMesh.position.set(0, -16, -38);
    this.scene.add(this.oceanMesh);

    // Subtle sunlit wave shimmer strips across ocean
    const glintGeo = new THREE.PlaneGeometry(14, 0.7);
    const glintMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    });
    for (let i = 0; i < 22; i++) {
      const glint = new THREE.Mesh(glintGeo, glintMat);
      glint.rotation.x = -Math.PI / 2;
      glint.position.set(((i * 37) % 140) - 70, -15.92, -i * 5.2 + 24);
      glint.scale.set(0.6 + (i % 4) * 0.35, 1, 1);
      this.scene.add(glint);
    }

    // Fluffy bright white daylight cloud clusters flanking the sky corridor
    const cloudGeo = new THREE.DodecahedronGeometry(1, 1);
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.96,
      metalness: 0.0,
      transparent: true,
      opacity: 0.92,
    });
    for (let i = 0; i < 14; i++) {
      const group = new THREE.Group();
      const puffs = 3 + (i % 3);
      for (let p = 0; p < puffs; p++) {
        const puff = new THREE.Mesh(cloudGeo, cloudMat);
        const rx = 2.2 + (p === 1 ? 1.4 : 0.4) + (i % 3) * 0.5;
        const ry = 1.0 + (p === 1 ? 0.8 : 0.15);
        const rz = 1.8 + (i % 2) * 0.5;
        puff.scale.set(rx, ry, rz);
        puff.position.set((p - (puffs - 1) * 0.5) * 2.5, (p % 2) * 0.55, (p % 3 - 1) * 0.8);
        group.add(puff);
      }
      const side = i % 2 === 0 ? -1 : 1;
      const baseY = -6.5 + (i % 4) * 3.8 + (i > 9 ? 6 : 0);
      group.position.set(side * (16 + (i % 5) * 5.5), baseY, -i * 6.0 + 6);
      this.scene.add(group);
      this.cloudGroups.push({
        group,
        baseY,
        phase: i * 1.13,
        speed: 0.45 + (i % 3) * 0.18,
      });
    }

    // Visual route framing arches along sky corridor
    [-10, -29, -52, -71].forEach((z, idx) => {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(6.5, 0.16, 8, 48, Math.PI),
        new THREE.MeshStandardMaterial({
          color: idx % 2 === 0 ? 0x06b6d4 : 0x7c3aed,
          emissive: idx % 2 === 0 ? 0x0891b2 : 0x6d28d9,
          emissiveIntensity: 0.35,
          roughness: 0.25,
        })
      );
      arch.position.set(0, idx * 0.9 + 1.0, z);
      this.scene.add(arch);
    });

    // Guide track rails for moving platforms (shows path clearly before jumping)
    const railMat = new THREE.MeshBasicMaterial({ color: 0x0284c7, transparent: true, opacity: 0.6 });
    const hRail = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.08, 0.12), railMat);
    hRail.position.set(0, 0.85, -26.2);
    this.scene.add(hRail);
    const vRail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 2.8, 0.12), railMat);
    vRail.position.set(0, 3.4, -68.4);
    this.scene.add(vRail);

    // Course layout along -Z:
    // 1. Start platform (Checkpoint 0)
    this.addPlatform(0, 0, 0, 6.2, 0.8, 6.2, 'static', { checkpointIndex: 0 });

    // 2. Basic jump tutorial
    this.addPlatform(0, 0.4, -7.2, 4.4, 0.7, 3.6, 'static');
    this.addPlatform(0, 0.9, -13.4, 4.2, 0.7, 3.6, 'static');

    // 3. Checkpoint 1 + moving platform
    this.addPlatform(0, 1.2, -19.8, 5.2, 0.8, 4.6, 'static', { checkpointIndex: 1 });
    this.addPlatform(0, 1.2, -26.2, 3.8, 0.65, 3.4, 'moving', { moveAxis: 'x', moveAmp: 3.4, moveSpeed: 1.35 });

    // Optional Shard 1 side platform
    this.addPlatform(5.6, 1.8, -19.8, 2.8, 0.6, 2.8, 'static');
    this.addShard(5.6, 3.1, -19.8);

    // 4. Checkpoint 2 + Phase Bridge puzzle
    this.addPlatform(0, 1.4, -33.2, 5.2, 0.8, 4.6, 'static', { checkpointIndex: 2 });
    this.addPlatform(-2.2, 1.7, -39.2, 3.2, 0.65, 3.4, 'phaseA');
    this.addPlatform(2.2, 2.0, -44.6, 3.2, 0.65, 3.4, 'phaseB');
    this.addPlatform(-2.2, 2.3, -50.0, 3.2, 0.65, 3.4, 'phaseA');

    // Shard 2 hovering near phase bridge midpoint
    this.addShard(2.2, 3.5, -44.6);

    // 5. Checkpoint 3 + Final ascent combining moving & phase
    this.addPlatform(0, 2.5, -56.4, 5.2, 0.8, 4.6, 'static', { checkpointIndex: 3 });
    this.addPlatform(0, 3.1, -62.5, 3.4, 0.65, 3.2, 'phaseB');
    this.addPlatform(0, 3.7, -68.4, 3.6, 0.65, 3.2, 'moving', { moveAxis: 'y', moveAmp: 1.0, moveSpeed: 1.5 });
    this.addShard(-3.8, 4.6, -62.5);
    this.addPlatform(-3.8, 3.4, -62.5, 2.6, 0.55, 2.6, 'phaseA');

    // 6. Final Beacon platform
    this.addPlatform(0, 4.0, -75.8, 6.4, 0.9, 6.4, 'finish');

    this.beaconMesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.95, 0),
      new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x06b6d4, emissiveIntensity: 1.4, roughness: 0.15 })
    );
    this.beaconMesh.position.set(0, 6.0, -75.8);
    this.scene.add(this.beaconMesh);

    this.beaconRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.7, 0.12, 12, 40),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.9 })
    );
    this.beaconRing.rotation.x = Math.PI / 2;
    this.beaconRing.position.set(0, 4.58, -75.8);
    this.scene.add(this.beaconRing);

    // Radiant sunlit vertical cyan/gold energy beam above Final Beacon (landmark visible from spawn)
    this.beaconBeamCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.48, 44, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.62,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
        fog: false,
      })
    );
    this.beaconBeamCore.position.set(0, 26.5, -75.8);
    this.scene.add(this.beaconBeamCore);

    this.beaconBeamHalo = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 1.15, 44, 16, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfbbf24,
        transparent: true,
        opacity: 0.28,
        blending: THREE.NormalBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
        fog: false,
      })
    );
    this.beaconBeamHalo.position.set(0, 26.5, -75.8);
    this.scene.add(this.beaconBeamHalo);

    // Pooled burst particles (zero external assets, NormalBlending for daylight visibility)
    this.particleGeo = new THREE.BoxGeometry(0.14, 0.14, 0.14);
    for (let i = 0; i < 48; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0x06b6d4,
        transparent: true,
        opacity: 0,
        blending: THREE.NormalBlending,
        depthWrite: false,
      });
      const mesh = new THREE.Mesh(this.particleGeo, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particlePool.push({
        mesh,
        mat,
        vel: new THREE.Vector3(),
        life: 0,
        maxLife: 0.4,
        gravity: 9.8,
        baseScale: 1,
      });
    }

    this.avatar = new ExplorerAvatar('#22d3ee', 'visor');
    this.scene.add(this.avatar.root);

    this.applyPhaseVisuals();
    this.resetRunState();
  }

  private addPlatform(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    kind: PlatformDef['kind'],
    opts: Partial<PlatformDef> = {}
  ): void {
    const colorMap: Record<PlatformDef['kind'], number> = {
      static: 0xf1f5f9,
      moving: 0xe0f2fe,
      phaseA: 0x06b6d4,
      phaseB: 0x7c3aed,
      finish: 0xfefce8,
    };
    const emissiveMap: Record<PlatformDef['kind'], number> = {
      static: 0x06b6d4,
      moving: 0x0284c7,
      phaseA: 0x06b6d4,
      phaseB: 0x7c3aed,
      finish: 0xf59e0b,
    };
    const texMap: Partial<Record<PlatformDef['kind'], THREE.CanvasTexture>> = {
      static: createMetalPanelTexture('#06b6d4'),
      moving: createMetalPanelTexture('#0284c7'),
      phaseA: createPhaseTexture('A'),
      phaseB: createPhaseTexture('B'),
      finish: createMetalPanelTexture('#f59e0b'),
    };
    const mat = new THREE.MeshStandardMaterial({
      map: texMap[kind],
      color: kind === 'phaseA' || kind === 'phaseB' ? 0xffffff : colorMap[kind],
      emissive: emissiveMap[kind],
      emissiveIntensity: kind === 'static' ? 0.06 : kind === 'moving' ? 0.14 : kind === 'finish' ? 0.18 : 0.32,
      roughness: kind === 'static' || kind === 'finish' ? 0.42 : 0.28,
      metalness: kind === 'static' || kind === 'finish' ? 0.12 : 0.25,
      transparent: kind === 'phaseA' || kind === 'phaseB',
      opacity: 1,
    });
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y - h * 0.5, z);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    this.scene.add(mesh);

    // Glowing corner beacon caps on moving platforms for crisp edge readability mid-jump
    if (kind === 'moving') {
      const capGeo = new THREE.BoxGeometry(0.24, 0.12, 0.24);
      const capMat = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 1.0,
        roughness: 0.2,
        metalness: 0.25,
      });
      this.movingCornerMats.push(capMat);
      const ox = Math.max(0.2, w * 0.5 - 0.18);
      const oz = Math.max(0.2, d * 0.5 - 0.18);
      const oy = h * 0.5 + 0.06;
      const corners: [number, number][] = [
        [-ox, -oz],
        [ox, -oz],
        [-ox, oz],
        [ox, oz],
      ];
      for (const [cx, cz] of corners) {
        const cap = new THREE.Mesh(capGeo, capMat);
        cap.position.set(cx, oy, cz);
        mesh.add(cap);
      }
    }

    if (typeof opts.checkpointIndex === 'number' && opts.checkpointIndex > 0) {
      const cpMat = new THREE.MeshStandardMaterial({ color: 0x475569, emissive: 0x22d3ee, emissiveIntensity: 0.2 });
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.5, 10), cpMat);
      pillar.position.set(-w * 0.38, y + 0.75, d * 0.32);
      this.scene.add(pillar);
      this.checkpointMats[opts.checkpointIndex] = cpMat;
    }

    this.platforms.push({
      mesh,
      basePos: new THREE.Vector3(x, y - h * 0.5, z),
      prevPos: new THREE.Vector3(x, y - h * 0.5, z),
      size: new THREE.Vector3(w, h, d),
      kind,
      mat,
      ...opts,
    });
  }

  private addShard(x: number, y: number, z: number): void {
    const mesh = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.42, 0),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 1.4, roughness: 0.15 })
    );
    mesh.position.set(x, y, z);
    this.scene.add(mesh);
    this.shards.push({ mesh, collected: false, baseY: y });
  }

  public mount(): void {
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    this.ctx.canvas.addEventListener('pointerdown', this.onPointerDown);
    window.addEventListener('pointermove', this.onPointerMove);
    window.addEventListener('pointerup', this.onPointerUp);
  }

  public start(): void {
    this.running = true;
    this.paused = false;
    this.pushHud();
  }

  public pause(): void {
    this.paused = true;
    this.keys.clear();
    this.dragging = false;
  }

  public resume(): void {
    this.paused = false;
  }

  public restart(): void {
    this.resetRunState();
    this.running = true;
    this.paused = false;
    this.ctx.audio.playPortal();
    this.pushHud();
  }

  private resetRunState(): void {
    this.playerPos.set(0, 0.25, 0);
    this.playerVel.set(0, 0, 0);
    this.checkpointPos.set(0, 0.25, 0);
    this.maxCheckpoint = 0;
    this.yaw = 0;
    this.pitch = 0.26;
    this.grounded = false;
    this.standingPlatform = null;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.phase = 'A';
    this.pendingPhase = null;
    this.phaseWarnTimer = 0;
    this.falls = 0;
    this.shardsCollected = 0;
    this.dashUsed = false;
    this.elapsedMs = 0;
    this.completed = false;
    this.result = null;
    this.shards.forEach((s) => {
      s.collected = false;
      s.mesh.visible = true;
    });
    this.checkpointMats.forEach((m) => {
      if (m) {
        m.color.setHex(0x475569);
        m.emissiveIntensity = 0.2;
      }
    });
    for (const p of this.particlePool) {
      p.life = 0;
      p.mesh.visible = false;
    }
    if (this.camera && this.camera.fov !== this.baseFov) {
      this.camera.fov = this.baseFov;
      this.camera.updateProjectionMatrix();
    }
    this.applyPhaseVisuals();
    this.avatar.root.position.copy(this.playerPos);
    this.avatar.root.rotation.y = Math.PI;
  }

  private requestPhaseToggle(): void {
    if (this.pendingPhase) return;
    const target: Phase = this.phase === 'A' ? 'B' : 'A';
    const standingKind = this.standingPlatform?.kind;
    if ((standingKind === 'phaseA' && target === 'B') || (standingKind === 'phaseB' && target === 'A')) {
      this.ctx.audio.playInvalid();
      this.ctx.onNotify('Safe lock: jump off this phase bridge before switching!', 'warn');
      return;
    }
    this.pendingPhase = target;
    this.phaseWarnTimer = 0.35;
    this.ctx.audio.playPhase();
  }

  private spawnBurst(
    origin: THREE.Vector3,
    color: number,
    count: number,
    speedMin: number,
    speedMax: number,
    upBias: number,
    maxLife: number,
    gravity = 10,
    scale = 1
  ): void {
    if (this.ctx.getSettings().reducedMotion) return;
    let spawned = 0;
    for (const p of this.particlePool) {
      if (p.life > 0) continue;
      const angle = Math.random() * Math.PI * 2;
      const speed = speedMin + Math.random() * (speedMax - speedMin);
      p.vel.set(
        Math.cos(angle) * speed,
        upBias + Math.random() * speed * 0.55,
        Math.sin(angle) * speed
      );
      p.mesh.position.copy(origin);
      p.mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      p.mat.color.setHex(color);
      p.mat.opacity = 0.95;
      p.life = maxLife * (0.8 + Math.random() * 0.35);
      p.maxLife = p.life;
      p.gravity = gravity;
      p.baseScale = scale * (0.75 + Math.random() * 0.5);
      p.mesh.scale.setScalar(p.baseScale);
      p.mesh.visible = true;
      spawned += 1;
      if (spawned >= count) break;
    }
  }

  private applyPhaseVisuals(): void {
    for (const p of this.platforms) {
      if (p.kind === 'phaseA') {
        const active = this.phase === 'A';
        p.mat.opacity = active ? 0.96 : 0.16;
        p.mat.emissiveIntensity = active ? 0.6 : 0.05;
      } else if (p.kind === 'phaseB') {
        const active = this.phase === 'B';
        p.mat.opacity = active ? 0.96 : 0.16;
        p.mat.emissiveIntensity = active ? 0.6 : 0.05;
      }
    }
  }

  private isPlatformSolid(p: PlatformDef): boolean {
    if (p.kind === 'phaseA') return this.phase === 'A';
    if (p.kind === 'phaseB') return this.phase === 'B';
    return true;
  }

  private tryDash(): void {
    if (this.dashCooldown > 0 || this.paused || this.completed) return;
    const f = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const r = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    const dir = new THREE.Vector3();
    if (this.keys.has('KeyW')) dir.add(f);
    if (this.keys.has('KeyS')) dir.sub(f);
    if (this.keys.has('KeyD')) dir.add(r);
    if (this.keys.has('KeyA')) dir.sub(r);
    if (dir.lengthSq() < 0.001) dir.copy(f);
    dir.normalize();
    this.dashDir.copy(dir);
    this.dashTimer = 0.18;
    this.dashCooldown = 1.15;
    this.dashUsed = true;
    this.playerVel.y = Math.max(0.5, this.playerVel.y * 0.2);
    this.ctx.audio.playDash();
  }

  public triggerAction(action: string): void {
    if (action === 'jump') this.jumpBufferTimer = 0.14;
    else if (action === 'dash') this.tryDash();
    else if (action === 'phase') this.requestPhaseToggle();
    else if (action === 'move:left') this.touchMove.x = -1;
    else if (action === 'move:right') this.touchMove.x = 1;
    else if (action === 'move:up') this.touchMove.y = 1;
    else if (action === 'move:down') this.touchMove.y = -1;
    else if (action === 'move:stop') this.touchMove = { x: 0, y: 0 };
  }

  private onKeyDown = (e: KeyboardEvent): void => {
    if (this.paused || !this.running || this.completed) return;
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      this.jumpBufferTimer = 0.14;
    } else if ((e.code === 'ShiftLeft' || e.code === 'ShiftRight') && !e.repeat) {
      this.tryDash();
    } else if ((e.code === 'KeyE' || e.code === 'KeyQ') && !e.repeat) {
      this.requestPhaseToggle();
    } else if (e.code === 'KeyR' && !e.repeat) {
      this.restart();
    }
    this.keys.add(e.code);
  };

  private onKeyUp = (e: KeyboardEvent): void => {
    this.keys.delete(e.code);
  };

  private onPointerDown = (e: PointerEvent): void => {
    if (this.paused || !this.running) return;
    this.dragging = true;
    this.lastPX = e.clientX;
    this.lastPY = e.clientY;
  };

  private onPointerMove = (e: PointerEvent): void => {
    if (!this.dragging || this.paused) return;
    const s = this.ctx.getSettings();
    const inv = s.invertY ? -1 : 1;
    this.yaw -= (e.clientX - this.lastPX) * 0.0055 * s.cameraSensitivity;
    this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - this.lastPY) * 0.004 * s.cameraSensitivity * inv, 0.08, 0.8);
    this.lastPX = e.clientX;
    this.lastPY = e.clientY;
  };

  private onPointerUp = (): void => {
    this.dragging = false;
  };

  public update(dt: number): void {
    if (!this.running || this.paused) return;
    this.time += dt;
    if (!this.completed) this.elapsedMs += dt * 1000;

    // Update moving platforms
    for (const p of this.platforms) {
      p.prevPos.copy(p.mesh.position);
      if (p.kind === 'moving' && p.moveAxis && p.moveAmp && p.moveSpeed) {
        const off = Math.sin(this.time * p.moveSpeed + (p.movePhase ?? 0)) * p.moveAmp;
        p.mesh.position.copy(p.basePos);
        p.mesh.position[p.moveAxis] += off;
      }
    }

    // Carry player with moving platform
    if (this.grounded && this.standingPlatform) {
      const delta = this.standingPlatform.mesh.position.clone().sub(this.standingPlatform.prevPos);
      this.playerPos.add(delta);
    }

    // Pending phase bridge switch with warning blink
    if (this.pendingPhase) {
      this.phaseWarnTimer -= dt;
      const blink = Math.sin(this.time * 42) > 0;
      for (const p of this.platforms) {
        if ((this.pendingPhase === 'B' && p.kind === 'phaseA') || (this.pendingPhase === 'A' && p.kind === 'phaseB')) {
          p.mat.opacity = blink ? 0.85 : 0.25;
        }
      }
      if (this.phaseWarnTimer <= 0) {
        this.phase = this.pendingPhase;
        this.pendingPhase = null;
        this.applyPhaseVisuals();
      }
    }

    // Rotate camera with arrow keys too for accessibility
    if (this.keys.has('ArrowLeft')) this.yaw += 1.9 * dt;
    if (this.keys.has('ArrowRight')) this.yaw -= 1.9 * dt;

    if (this.dashCooldown > 0) this.dashCooldown = Math.max(0, this.dashCooldown - dt);
    if (this.coyoteTimer > 0) this.coyoteTimer = Math.max(0, this.coyoteTimer - dt);
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer = Math.max(0, this.jumpBufferTimer - dt);

    let speedRatio = 0;
    if (this.dashTimer > 0) {
      this.dashTimer -= dt;
      this.playerPos.addScaledVector(this.dashDir, 19.5 * dt);
      speedRatio = 1;
    } else {
      let mf = this.touchMove.y;
      let mr = this.touchMove.x;
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) mf += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) mf -= 1;
      if (this.keys.has('KeyD')) mr += 1;
      if (this.keys.has('KeyA')) mr -= 1;
      const f = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
      const r = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
      const move = new THREE.Vector3().addScaledVector(f, mf).addScaledVector(r, mr);
      if (move.lengthSq() > 0.001) {
        move.normalize();
        this.playerPos.addScaledVector(move, 7.8 * dt);
        speedRatio = 1;
        this.avatar.root.rotation.y = Math.atan2(move.x, move.z);
      }
    }

    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.playerVel.y = 9.4;
      this.grounded = false;
      this.standingPlatform = null;
      this.coyoteTimer = 0;
      this.jumpBufferTimer = 0;
      this.ctx.audio.playJump();
    }

    const prevY = this.playerPos.y;
    const wasGrounded = this.grounded;
    this.playerVel.y -= 23 * dt;
    this.playerPos.y += this.playerVel.y * dt;

    // Platform top landing collision
    this.grounded = false;
    this.standingPlatform = null;
    for (const p of this.platforms) {
      if (!this.isPlatformSolid(p)) continue;
      const hw = p.size.x * 0.5 + 0.34;
      const hd = p.size.z * 0.5 + 0.34;
      const topY = p.mesh.position.y + p.size.y * 0.5;
      const insideXZ =
        Math.abs(this.playerPos.x - p.mesh.position.x) <= hw &&
        Math.abs(this.playerPos.z - p.mesh.position.z) <= hd;
      if (insideXZ && this.playerVel.y <= 0 && prevY >= topY - 0.35 && this.playerPos.y <= topY + 0.05) {
        this.playerPos.y = topY;
        this.playerVel.y = 0;
        this.grounded = true;
        this.standingPlatform = p;
        this.coyoteTimer = 0.13;
        if (!wasGrounded) {
          this.ctx.audio.playLand();
          this.spawnBurst(
            new THREE.Vector3(this.playerPos.x, topY + 0.08, this.playerPos.z),
            0xbae6fd,
            8,
            2.0,
            3.8,
            1.4,
            0.36,
            9,
            0.85
          );
        }

        if (typeof p.checkpointIndex === 'number' && p.checkpointIndex > this.maxCheckpoint) {
          this.maxCheckpoint = p.checkpointIndex;
          this.checkpointPos.set(p.mesh.position.x, topY + 0.25, p.mesh.position.z);
          const cpMat = this.checkpointMats[p.checkpointIndex];
          if (cpMat) {
            cpMat.color.setHex(0x22d3ee);
            cpMat.emissiveIntensity = 1.6;
          }
          this.spawnBurst(
            new THREE.Vector3(p.mesh.position.x, topY + 0.9, p.mesh.position.z),
            0x22d3ee,
            18,
            1.8,
            4.6,
            4.2,
            0.7,
            7.5,
            1.15
          );
          this.ctx.audio.playSwitch();
          this.ctx.onNotify(`Checkpoint ${p.checkpointIndex} reached!`, 'success');
        }
        break;
      }
    }

    // Fall recovery
    if (this.playerPos.y < -9.5) {
      this.falls += 1;
      this.playerPos.copy(this.checkpointPos);
      this.playerVel.set(0, 0, 0);
      this.dashTimer = 0;
      this.ctx.audio.playInvalid();
      this.ctx.onNotify('Returned to last checkpoint.', 'warn');
    }

    // Shard pickups
    this.shards.forEach((s, i) => {
      if (s.collected) return;
      s.mesh.rotation.y += dt * 2.2;
      s.mesh.position.y = s.baseY + Math.sin(this.time * 3 + i) * 0.22;
      if (s.mesh.position.distanceTo(this.playerPos.clone().add(new THREE.Vector3(0, 1.0, 0))) < 1.35) {
        s.collected = true;
        s.mesh.visible = false;
        this.shardsCollected += 1;
        this.spawnBurst(s.mesh.position, 0xfde047, 16, 2.5, 5.2, 2.6, 0.58, 6.5, 1.1);
        this.ctx.audio.playPickup();
        this.ctx.onNotify(`Energy Shard ${this.shardsCollected}/3 collected!`, 'success');
      }
    });

    // Update pooled burst particles
    for (const p of this.particlePool) {
      if (p.life <= 0) continue;
      p.life -= dt;
      if (p.life <= 0) {
        p.mesh.visible = false;
        continue;
      }
      p.vel.y -= p.gravity * dt;
      p.mesh.position.addScaledVector(p.vel, dt);
      p.mesh.rotation.x += dt * 4;
      p.mesh.rotation.y += dt * 5;
      const t = p.life / p.maxLife;
      p.mat.opacity = t * 0.95;
      p.mesh.scale.setScalar(p.baseScale * (0.4 + t * 0.6));
    }

    // Beacon animation & finish check
    const reducedMotion = this.ctx.getSettings().reducedMotion;
    this.beaconMesh.rotation.y += dt * 1.6;
    this.beaconMesh.position.y = 6.0 + Math.sin(this.time * 2.5) * 0.22;
    this.beaconRing.rotation.z += dt * 0.9;
    const beamCoreMat = this.beaconBeamCore.material as THREE.MeshBasicMaterial;
    const beamHaloMat = this.beaconBeamHalo.material as THREE.MeshBasicMaterial;
    const oceanMat = this.oceanMesh.material as THREE.MeshStandardMaterial;
    if (reducedMotion) {
      beamCoreMat.opacity = 0.62;
      beamHaloMat.opacity = 0.28;
      this.beaconBeamCore.scale.set(1, 1, 1);
      oceanMat.emissiveIntensity = 0.22;
      for (const m of this.movingCornerMats) m.emissiveIntensity = 1.0;
    } else {
      const pulse = 0.5 + 0.5 * Math.sin(this.time * 3.2);
      beamCoreMat.opacity = 0.54 + pulse * 0.18;
      beamHaloMat.opacity = 0.22 + pulse * 0.12;
      const radial = 0.94 + pulse * 0.12;
      this.beaconBeamCore.scale.set(radial, 1, radial);
      oceanMat.emissiveIntensity = 0.18 + (0.5 + 0.5 * Math.sin(this.time * 1.8)) * 0.1;
      for (const c of this.cloudGroups) {
        c.group.position.y = c.baseY + Math.sin(this.time * c.speed + c.phase) * 0.45;
      }
      const capPulse = 0.85 + (0.5 + 0.5 * Math.sin(this.time * 4.5)) * 0.65;
      for (const m of this.movingCornerMats) m.emissiveIntensity = capPulse;
    }
    if (!this.completed && this.playerPos.distanceTo(new THREE.Vector3(0, 4.0, -75.8)) < 2.9) {
      this.finishTrial();
    }

    this.avatar.root.position.copy(this.playerPos);
    this.avatar.setShadowOffset(this.grounded ? 0 : 1.5);
    this.avatar.animate(dt, speedRatio, this.grounded);

    const camDist = 7.6;
    const targetCam = new THREE.Vector3(
      this.playerPos.x + Math.sin(this.yaw) * Math.cos(this.pitch) * camDist,
      this.playerPos.y + 2.4 + Math.sin(this.pitch) * camDist,
      this.playerPos.z + Math.cos(this.yaw) * Math.cos(this.pitch) * camDist
    );
    this.camera.position.lerp(targetCam, Math.min(1, dt * 11));
    this.camera.lookAt(this.playerPos.x, this.playerPos.y + 1.5, this.playerPos.z);

    // Subtle camera FOV kick during air dash, returning smoothly to base FOV
    const targetFov = !reducedMotion && this.dashTimer > 0 ? this.dashFov : this.baseFov;
    const fovLerp = Math.min(1, dt * (this.dashTimer > 0 ? 16 : 6.5));
    const nextFov = THREE.MathUtils.lerp(this.camera.fov, targetFov, fovLerp);
    if (Math.abs(nextFov - this.camera.fov) > 0.01) {
      this.camera.fov = nextFov;
      this.camera.updateProjectionMatrix();
    }

    this.hudTimer += dt;
    if (this.hudTimer > 0.08) {
      this.hudTimer = 0;
      this.pushHud();
    }
  }

  private finishTrial(): void {
    this.completed = true;
    const timeSec = this.elapsedMs / 1000;
    const score = Math.max(
      250,
      Math.round(700 + this.shardsCollected * 150 - this.falls * 90 - Math.max(0, timeSec - 45) * 4 + (this.dashUsed ? 0 : 100))
    );
    const medal: Medal = score >= 900 ? 'gold' : score >= 650 ? 'silver' : 'bronze';
    const optionalObjectives: string[] = [];
    if (this.shardsCollected === 3) optionalObjectives.push('All 3 Energy Shards');
    if (this.falls === 0) optionalObjectives.push('Zero-Fall Clean Run');
    if (!this.dashUsed) optionalObjectives.push('No-Dash Mastery');

    this.result = {
      attemptId: `sky-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      gameId: 'skybound',
      completed: true,
      score,
      durationMs: Math.round(this.elapsedMs),
      medal,
      collectiblesFound: this.shardsCollected,
      collectiblesTotal: 3,
      deathsOrFalls: this.falls,
      optionalObjectives,
      completedAt: Date.now(),
      summaryNote: `Cleared in ${timeSec.toFixed(1)}s • ${this.falls} fall${this.falls === 1 ? '' : 's'} • ${this.shardsCollected}/3 shards`,
    };
    this.ctx.audio.playVictory();
    this.disposed = true;
  this.ctx.onComplete(this.result);
  }

  private pushHud(): void {
    const secs = (this.elapsedMs / 1000).toFixed(1);
    this.ctx.onHudUpdate({
      title: 'Skybound Circuit',
      objective: 'Reach the Final Beacon at the summit. Press E to toggle Phase Bridges.',
      metrics: [
        { label: 'Time', value: `${secs}s` },
        { label: 'Shards', value: `${this.shardsCollected}/3`, accent: '#fde047' },
        { label: 'Falls', value: `${this.falls}`, accent: this.falls === 0 ? '#34d399' : '#fb7185' },
      ],
      phaseLabel: this.pendingPhase ? `SWITCHING → ${this.pendingPhase}` : `PHASE ${this.phase}`,
      phaseColor: this.phase === 'A' ? '#22d3ee' : '#a78bfa',
      dashCooldownRatio: 1 - this.dashCooldown / 1.15,
      statusHint: 'Space: Jump • Shift: Dash • E: Phase',
      touchControls: 'skybound',
    });
  }

  public getScene(): THREE.Scene { return this.scene; }
  public getCamera(): THREE.PerspectiveCamera { return this.camera; }
  public getResult(): TrialResult | null { return this.result; }
  public getDiagnostics?(): ModuleDiagnostics {
    return {
      moduleId: this.id,
      mounted: !!this.ctx,
      paused: this.paused,
      disposed: this.disposed,
      activeObjects: this.platforms.length + this.shards.length,
      geometries: 0, // procedural Three.js geometry only
      materials: 0, // tracked via material counts if needed
    };
  }
  public resize(width: number, height: number): void {
    this.camera.aspect = width / Math.max(1, height);
    this.camera.updateProjectionMatrix();
  }

  public dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('pointermove', this.onPointerMove);
    window.removeEventListener('pointerup', this.onPointerUp);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}
