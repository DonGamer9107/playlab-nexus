import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Tidal timing/positioning trial with pure solver
export type TidalZone = 'low' | 'mid' | 'high';

// Pure helper: validate tidal zone state
export function isValidTidalState(zone: TidalZone): boolean {
  return ['low', 'mid', 'high'].includes(zone);
}

// Pure helper: validate tidal zone position bounds
export function validateTidalPosition(x: number, y: number, z: number): boolean {
  return x >= 0 && y >= 0 && z >= 0;
}

// GameModule implementation for Tideline
// Maps to 'driftcity' TrialId since tideline is an expansion concept
export class TidelineModule implements GameModule {
  public readonly id = 'driftcity' as const;
  public readonly name = 'Tideline' as const;
  public readonly description = 'Tidal timing puzzle: shift water levels to move objects and reveal routes';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private zones = new Map<string, TidalZone>();
  private objects = new Map<string, THREE.Mesh>();
  private playerPos = new THREE.Vector3(0, 0.5, 0);
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo zones and objects
    this.zones.set('low', 'low');
    this.zones.set('mid', 'mid');
    this.zones.set('high', 'high');

    // Create a simple water plane
    const geometry = new THREE.PlaneGeometry(10, 5);
    const material = new THREE.MeshStandardMaterial({ color: 0x4a90e2, transparent: true, opacity: 0.7 });
    const water = new THREE.Mesh(geometry, material);
    water.rotation.x = Math.PI / 2;
    water.position.y = 0;
    this.scene.add(water);
    this.zones.set('water-plane', 'mid');

    // Create a movable object
    const geometry2 = new THREE.BoxGeometry(1, 1, 1);
    const material2 = new THREE.MeshStandardMaterial({ color: 0xffa500 });
    const obj = new THREE.Mesh(geometry2, material2);
    obj.position.set(2, 0.5, 0);
    this.objects.set('obj-mid', obj);
    this.zones.set('obj-mid', 'mid');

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
    this.zones.clear();
    this.objects.clear();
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
      activeObjects: this.objects.size,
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