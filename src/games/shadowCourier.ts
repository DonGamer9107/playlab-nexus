import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Shadow Courier: step-stealth delivery with pure path validation
// Maps to 'loopline' TrialId since shadow is an expansion concept
export type ShadowDirection = 'north' | 'south' | 'east' | 'west';

// Pure helper: validate shadow movement direction
export function isValidShadowDirection(dir: ShadowDirection): boolean {
  return ['north', 'south', 'east', 'west'].includes(dir);
}

// Pure helper: compute new position after shadow step
export function stepShadowPosition(x: number, y: number, z: number, dir: ShadowDirection): [number, number, number] {
  switch (dir) {
    case 'north': return [x, y, Math.max(0, z - 1)];
    case 'south': return [x, y, z + 1];
    case 'east': return [Math.max(0, x + 1), y, z];
    case 'west': return [Math.max(0, x - 1), y, z];
    default: return [x, y, z];
  }
}

// GameModule implementation for Shadow Courier
// Maps to 'loopline' TrialId since shadow is an expansion concept
export class ShadowCourierModule implements GameModule {
  public readonly id = 'loopline' as const;
  public readonly name = 'Shadow Courier' as const;
  public readonly description = 'Shadow-step stealth delivery: rotate mirrors and move blockers to carve safe shadow corridors';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private path: Array<{x: number, y: number, z: number}> = [];
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo path
    this.path = [{ x: 0, y: 0, z: 0 }, { x: 1, y: 0, z: 0 }, { x: 1, y: 0, z: 1 }];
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
    this.path = [{ x: 0, y: 0, z: 0 }];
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