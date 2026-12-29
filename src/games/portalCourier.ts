import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Portal Courier: paired-portal delivery puzzle with pure BFS reachability
// Maps to 'zombies' TrialId since portal is an expansion concept (wave 2)
export type PortalDirection = 'north' | 'south' | 'east' | 'west';

// Pure helper: validate portal movement direction
export function isValidPortalDirection(dir: PortalDirection): boolean {
  return ['north', 'south', 'east', 'west'].includes(dir);
}

// Pure helper: BFS reachability through portals
export function canReachDestination(
  startX: number, startY: number, startZ: number,
  targetX: number, targetY: number, targetZ: number,
  portals: Array<{from: [number, number, number], to: [number, number, number]}>,
  maxSteps: number = 20
): boolean {
  // Simple BFS to check if target is reachable via portals
  const visited = new Set<string>();
  const queue = [{ x: startX, y: startY, z: startZ, steps: 0 }];

  while (queue.length > 0) {
    const { x, y, z, steps } = queue.shift()!;
    
    if (steps >= maxSteps) continue;
    if (x === targetX && y === targetY && z === targetZ) return true;

    const key = `${x},${y},${z}`;
    if (visited.has(key)) continue;
    visited.add(key);

    // Try walking to adjacent cells
    const dirs = [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]];
    for (const [dx, dy, dz] of dirs) {
      const nx = x + dx, ny = y + dy, nz = z + dz;
      const nkey = `${nx},${ny},${nz}`;
      if (!visited.has(nkey)) {
        queue.push({ x: nx, y: ny, z: nz, steps: steps + 1 });
      }
    }

    // Try portal jumps
    for (const portal of portals) {
      const [pfx, pfy, pfz] = portal.from;
      const [ptx, pty, ptz] = portal.to;
      if (x === pfx && y === pfy && z === pfz) {
        queue.push({ x: ptx, y: pty, z: ptz, steps: steps + 1 });
      }
      if (x === ptx && y === pty && z === ptz) {
        queue.push({ x: pfx, y: pfy, z: pfz, steps: steps + 1 });
      }
    }
  }
  return false;
}

// GameModule implementation for Portal Courier
// Maps to 'zombies' TrialId since portal is an expansion concept
export class PortalCourierModule implements GameModule {
  public readonly id = 'zombies' as const;
  public readonly name = 'Portal Courier' as const;
  public readonly description = 'Portal delivery puzzle: route energy parcels through paired portals';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private portals: Array<{from: [number, number, number], to: [number, number, number]}> = [];
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo portals
    this.portals = [
      { from: [0, 0, 0], to: [5, 0, 0] },
      { from: [5, 0, 0], to: [0, 0, 0] },
    ];
    this.running = true;
  }

  public mount(): void {
    // Called when module is mounted onto the hub
  }

  public start(): void {
    // Called when trial starts
    this.elapsedMs = 0;
    this.completed = false;
    this.result = null;
  }

  public update(dt: number): void {
    if (this.paused || !this.running || this.completed) return;
    this.elapsedMs += dt * 1000;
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
    this.portals = [
      { from: [0, 0, 0], to: [5, 0, 0] },
      { from: [5, 0, 0], to: [0, 0, 0] },
    ];
    this.running = true;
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
      activeObjects: 0,
      geometries: 0, // procedural Three.js only
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'reset') {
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