import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Micro Builder: assemble a valid route from platforms, ramps, and switches within budget
// Maps to 'zombies' TrialId since both are constrained construction/puzzle (wave 4)
export type PlatformType = 'static' | 'moving' | 'rotating' | 'breakable';

// Pure helper: validate platform type
export function isValidPlatform(p: PlatformType): boolean {
  return ['static', 'moving', 'rotating', 'breakable'].includes(p);
}

// Pure helper: platform cost (budget)
export function platformCost(platform: PlatformType): number {
  const costs: Record<PlatformType, number> = {
    static: 10,
    moving: 25,
    rotating: 30,
    breakable: 15,
  };
  return costs[platform];
}

// Pure helper: max platforms allowed
export function maxPlatforms(): number {
  return 10;
}

// GameModule implementation for Micro Builder
// Maps to 'microbuilder' TrialId - need to check if valid
// Wait - 'microbuilder' is in FUTURE_EXPERIENCES but must map to one of the 6 TrialIds
// The 6 are: skybound, loopline, cubestack, bounce, driftcity, zombies
// Let's map to 'zombies' since both are wave 4 construction-adjacent
export class MicroBuilderModule implements GameModule {
  public readonly id = 'zombies' as const;
  public readonly name = 'Micro Builder' as const;
  public readonly description = 'Assemble a valid route from platforms, ramps, and switches within budget';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private platforms = new Map<string, THREE.Mesh>();
  private switches = new Map<string, THREE.Mesh>();
  private budget = 100;
  private spent = 0;
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with budget display area and empty space
    const budgetGeo = new THREE.BoxGeometry(8, 1, 1);
    const budgetMat = new THREE.MeshStandardMaterial({ color: 0xffffff });
    const budgetBox = new THREE.Mesh(budgetGeo, budgetMat);
    budgetBox.position.set(0, 2, -8);
    this.scene.add(budgetBox);

    // Spawn first platform as example
    const platformGeo = new THREE.BoxGeometry(2, 0.5, 2);
    const platformMat = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    const platform = new THREE.Mesh(platformGeo, platformMat);
    platform.position.set(0, 0.25, 0);
    this.platforms.set('platform-0', platform);
    this.scene.add(platform);

    // Switch
    const switchGeo = new THREE.CylinderGeometry(0.3, 0.3, 1, 8);
    const switchMat = new THREE.MeshStandardMaterial({ color: 0xffa500 });
    const sw = new THREE.Mesh(switchGeo, switchMat);
    sw.position.set(5, 0.25, 0);
    this.switches.set('sw-0', sw);
    this.scene.add(sw);

    this.running = true;
  }

  public mount(): void {
    // Called when module is mounted onto the hub
  }

  public start(): void {
    // Called when trial starts
    this.elapsedMs = 0;
    this.spent = 0;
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
    this.spent = 0;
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
      activeObjects: this.platforms.size + this.switches.size,
      geometries: 0,
      materials: 0,
    };
  }

  public triggerAction?(action: string): void {
    if (action === 'place-static') {
      if (this.spent + platformCost('static') <= this.budget) {
        this.spent += platformCost('static');
        const platformGeo = new THREE.BoxGeometry(2, 0.5, 2);
        const platformMat = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
        const platform = new THREE.Mesh(platformGeo, platformMat);
        platform.position.set(
          Math.random() * 6 - 3, 0.25, Math.random() * 6 - 3
        );
        this.platforms.set(`platform-${Date.now()}`, platform);
        this.scene.add(platform);
      }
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