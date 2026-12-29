import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Gravity Lab: rotate discrete gravity vectors so blocks settle onto pressure plates
// Maps to 'bounce' TrialId since both are deterministic physics puzzle (wave 4)
export type GravityDirection = 'up' | 'down' | 'left' | 'right' | 'forward' | 'backward';

// Pure helper: validate gravity direction
export function isValidDirection(dir: GravityDirection): boolean {
  return ['up', 'down', 'left', 'right', 'forward', 'backward'].includes(dir);
}

// Pure helper: gravity force vector - returns [x, y, z]
export function gravityVector(dir: GravityDirection): [number, number, number] {
  switch (dir) {
    case 'up': return [0, 1, 0];
    case 'down': return [0, -1, 0];
    case 'left': return [-1, 0, 0];
    case 'right': return [1, 0, 0];
    case 'forward': return [0, 0, 1];
    case 'backward': return [0, 0, -1];
    default: return [0, -1, 0];
  }
}

// Pure helper: opposite gravity direction
export function oppositeDirection(dir: GravityDirection): GravityDirection {
  const opposites: Record<GravityDirection, GravityDirection> = {
    up: 'down',
    down: 'up',
    left: 'right',
    right: 'left',
    forward: 'backward',
    backward: 'forward',
  };
  return opposites[dir];
}

// GameModule implementation for Gravity Lab
// Maps to 'bounce' TrialId
export class GravityLabModule implements GameModule {
  public readonly id = 'bounce' as const;
  public readonly name = 'Gravity Lab' as const;
  public readonly description = 'Rotate discrete gravity vectors so blocks settle onto pressure plates';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private blocks = new Map<string, THREE.Mesh>();
  private plates = new Map<string, THREE.Mesh>();
  private currentDir: GravityDirection = 'down';
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with blocks and pressure plates
    // 3 blocks positioned above plates
    const blockGeo = new THREE.BoxGeometry(1, 1, 1);
    const blockMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });

    for (let i = 0; i < 3; i++) {
      const block = new THREE.Mesh(blockGeo, blockMat);
      block.position.set(i - 1, 2, 0);
      this.blocks.set(`block-${i}`, block);
      this.scene.add(block);

      // Pressure plate
      const plateGeo = new THREE.BoxGeometry(2, 0.2, 2);
      const plateMat = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
      const plate = new THREE.Mesh(plateGeo, plateMat);
      plate.position.set(i - 1, 0.1, -2);
      this.plates.set(`plate-${i}`, plate);
      this.scene.add(plate);
    }

    // Apply initial gravity
    this.applyGravity();

    this.running = true;
  }

  private applyGravity(): void {
    const [gx, gy, gz] = gravityVector(this.currentDir as GravityDirection);
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh && this.blocks.has(obj.uuid)) {
        // Simple gravity effect: move blocks along gravity vector
        obj.position.x += gx * 0.01;
        obj.position.y += gy * 0.01;
        obj.position.z += gz * 0.01;
      }
    });
  }

  public mount(): void {
    // Called when module is mounted onto the hub
  }

  public start(): void {
    // Called when trial starts
    this.elapsedMs = 0;
    this.completed = false;
    this.result = null;
    this.applyGravity();
  }

  public update(dt: number): void {
    if (this.paused || !this.running || this.completed) return;
    this.elapsedMs += dt * 1000;
    this.applyGravity();
  }

  public resize(width: number, height: number): void {
    if (this.camera) {
      this.camera.aspect = width / Math.max(1, height);
      this.camera.updateProjectionMatrix();
    }
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public restart(): void {
    this.elapsedMs = 0;
    this.completed = false;
    this.result = null;
    this.currentDir = 'down';
    this.running = true;
    this.applyGravity();
  }

  public complete(result: TrialResult): void {
    this.completed = true;
    this.result = result;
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
      activeObjects: this.blocks.size + this.plates.size,
      geometries: 0,
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'rotate') {
      // Cycle to next gravity direction
      const order: GravityDirection[] = ['up', 'down', 'left', 'right', 'forward', 'backward'];
      const currentIdx = order.indexOf(this.currentDir);
      const nextIdx = (currentIdx + 1) % order.length;
      this.currentDir = order[nextIdx] as GravityDirection;
      this.applyGravity();
    } else if (action === 'reset') {
      this.restart();
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.scene.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }
}