import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Drift Delivery: drift to charge energy & deliver intact across stunt ramps
// Maps to 'driftcity' TrialId since both are open-world driving on coastal island (wave 3)
export type VehicleType = 'GTR' | 'Hypercar' | 'SUV' | 'Muscle';

// Pure helper: validate vehicle type
export function isValidVehicle(v: VehicleType): boolean {
  return ['GTR', 'Hypercar', 'SUV', 'Muscle'].includes(v);
}

// Pure helper: get vehicle top speed
export function topSpeed(vehicle: VehicleType): number {
  const speeds: Record<VehicleType, number> = {
    GTR: 280,
    Hypercar: 320,
    SUV: 200,
    Muscle: 240,
  };
  return speeds[vehicle];
}

// Pure helper: vehicle drift multiplier
export function driftMultiplier(vehicle: VehicleType): number {
  const mults: Record<VehicleType, number> = {
    GTR: 1.5,
    Hypercar: 1.8,
    SUV: 1.2,
    Muscle: 1.4,
  };
  return mults[vehicle];
}

// GameModule implementation for Drift Delivery
// Maps to 'driftcity' TrialId
export class DriftDeliveryModule implements GameModule {
  public readonly id = 'driftcity' as const;
  public readonly name = 'Drift Delivery' as const;
  public readonly description = 'Drift to charge energy & deliver intact across stunt ramps';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private checkpoints = new Map<string, THREE.Mesh>();
  private currentVehicle: VehicleType = 'GTR';
  private nitroLevel = 100;
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with 4 checkpoints and vehicle spawn
    for (let i = 0; i < 4; i++) {
      const cpGeo = new THREE.CircleGeometry(0.5, 16);
      const cpMat = new THREE.MeshStandardMaterial({ color: 0xffa500 });
      const checkpoint = new THREE.Mesh(cpGeo, cpMat);
      checkpoint.position.set(i * 10, 0.1, 0);
      this.checkpoints.set(`cp-${i}`, checkpoint);
      this.scene.add(checkpoint);
    }

    // Spawn vehicle
    const vehicleGeo = new THREE.BoxGeometry(2, 1, 4);
    const vehicleMat = new THREE.MeshStandardMaterial({ color: 0x0000ff });
    const vehicle = new THREE.Mesh(vehicleGeo, vehicleMat);
    vehicle.position.set(0, 0.5, -5);
    this.scene.add(vehicle);

    this.running = true;
  }

  public mount(): void {
    // Called when module is mounted onto the hub
  }

  public start(): void {
    // Called when trial starts
    this.elapsedMs = 0;
    this.nitroLevel = 100;
    this.completed = false;
    this.result = null;
  }

  public update(dt: number): void {
    if (this.paused || !this.running || this.completed) return;
    this.elapsedMs += dt * 1000;
    // Natural nitro drain
    this.nitroLevel = Math.max(0, this.nitroLevel - dt * 10);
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
    this.nitroLevel = 100;
    this.completed = false;
    this.result = null;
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
      activeObjects: this.checkpoints.size + 1, // +1 for vehicle
      geometries: 0,
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'nitro') {
      this.nitroLevel = Math.min(100, this.nitroLevel + 20);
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