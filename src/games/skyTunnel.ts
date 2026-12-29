import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Sky Tunnel: glider piloting through 3 depth lanes with ring challenges
// Maps to 'bounce' TrialId since both are 3D flight/physics arena (wave 3)
export type FlightPolarity = 'north' | 'south';

// Pure helper: validate flight polarity
export function isValidPolarity(p: FlightPolarity): boolean {
  return ['north', 'south'].includes(p);
}

// Pure helper: compute lane index from polarity
export function laneFromPolarity(polarity: FlightPolarity): number {
  return polarity === 'north' ? 0 : 2;
}

// Pure helper: next polarity in sequence
export function nextPolarity(p: FlightPolarity): FlightPolarity {
  return p === 'north' ? 'south' : 'north';
}

// GameModule implementation for Sky Tunnel
// Maps to 'bounce' TrialId
export class SkyTunnelModule implements GameModule {
  public readonly id = 'bounce' as const;
  public readonly name = 'Sky Tunnel' as const;
  public readonly description = 'Glider piloting through 3 depth lanes with ring challenges';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private rings = new Map<string, THREE.Mesh>();
  private currentLane = 1;
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with 3 lanes and rings
    for (let i = 0; i < 3; i++) {
      const ringGeo = new THREE.TorusGeometry(0.5, 0.1, 16, 32);
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set((i - 1) * 3, 1, 5);
      ring.rotation.x = Math.PI / 2;
      this.rings.set(`ring-${i}`, ring);
      this.scene.add(ring);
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
    this.currentLane = 1;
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
      activeObjects: this.rings.size,
      geometries: 0,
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