import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Maze Morph: rotating room modules 90° steps to align doors and build connected escape paths
// Maps to 'cubestack' TrialId since maze morph is a grid-based spatial puzzle
export type RotationDirection = 'clockwise' | 'counterclockwise';

// Pure helper: validate rotation direction
export function isValidRotationDirection(dir: RotationDirection): boolean {
  return ['clockwise', 'counterclockwise'].includes(dir);
}

// Pure helper: compute new rotation after 90° step
export function stepRotation(turns: number, dir: RotationDirection): number {
  const step = dir === 'clockwise' ? 1 : -1;
  return ((turns + step) % 4 + 4) % 4;
}

// Pure helper: validate that a rotation step stays within 0-3 range
export function validateRotationStep(step: number): boolean {
  return step >= 0 && step <= 3;
}

// GameModule implementation for Maze Morph
// Maps to 'cubestack' TrialId since maze morph is a grid-based spatial puzzle
export class MazeMorphModule implements GameModule {
  public readonly id = 'cubestack' as const;
  public readonly name = 'Maze Morph' as const;
  public readonly description = 'Rotate connected room modules in 90° steps to align doors and build connected escape paths';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private rotation = 0;
  private rooms = new Map<string, THREE.Group>();
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo rooms using Groups
    this.rotation = 0;
    for (let i = 0; i < 4; i++) {
      const group = new THREE.Group();
      const geometry = new THREE.BoxGeometry(2, 2, 2);
      const material = new THREE.MeshStandardMaterial({ color: new THREE.Color().setHSL(i / 4, 0.5, 0.5) });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set((i % 2) * 3 - 3, 1, Math.floor(i / 2) * 3 - 3);
      group.add(mesh);
      this.rooms.set(`room-${i}`, group);
      this.scene.add(group);
    }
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
    this.rotation = 0;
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
      activeObjects: this.rooms.size,
      geometries: 0, // procedural Three.js only
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'rotate') {
      this.rotation = stepRotation(this.rotation, 'clockwise');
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