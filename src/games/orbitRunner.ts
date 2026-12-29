import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Orbit Runner: transfer between circular paths with momentum timing
// Maps to 'orbit' TrialId since both are momentum/timing-based (wave 3)
export type OrbitalZone = 'low' | 'mid' | 'high';

// Pure helper: validate orbital zone
export function isValidZone(zone: OrbitalZone): boolean {
  return ['low', 'mid', 'high'].includes(zone);
}

// Pure helper: zone orbit speed
export function orbitSpeed(zone: OrbitalZone): number {
  const speeds: Record<OrbitalZone, number> = {
    low: 2,
    mid: 1.5,
    high: 1,
  };
  return speeds[zone];
}

// Pure helper: next zone in sequence
export function nextZone(zone: OrbitalZone): OrbitalZone {
  if (zone === 'low') return 'mid';
  if (zone === 'mid') return 'high';
  return 'low'; // wraps
}

// GameModule implementation for Orbit Runner
// Maps to 'orbit' TrialId
export class OrbitRunnerModule implements GameModule {
  public readonly id = 'bounce' as const;
  public readonly name = 'Orbit Runner' as const;
  public readonly description = 'Transfer between circular paths with momentum timing';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private zones = new Map<string, THREE.Group>();
  private currentZone: OrbitalZone = 'low';
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with 3 orbital zones
    for (let i = 0; i < 3; i++) {
      const zone: OrbitalZone = ['low', 'mid', 'high'][i] as OrbitalZone;
      const group = new THREE.Group();
      const pathGeo = new THREE.TorusGeometry(2 + i * 2, 0.3, 16, 32);
      const pathMat = new THREE.MeshStandardMaterial({ color: [0x00ff00, 0x00aaff, 0xff00aa][i] });
      const path = new THREE.Mesh(pathGeo, pathMat as THREE.Material);
      path.rotation.x = Math.PI / 2;
      group.add(path);
      group.position.set(0, 0, -5 - i * 4);
      this.zones.set(`zone-${i}`, group);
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
    this.currentZone = 'low';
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
      activeObjects: this.zones.size,
      geometries: 0,
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'next') {
      this.currentZone = nextZone(this.currentZone);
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