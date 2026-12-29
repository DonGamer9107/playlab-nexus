import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Magnetron: polarity magnetic blocks - attract or repel objects to slide onto switches
// Maps to 'magnetron' TrialId since magnetron is a polarity/object routing puzzle (wave 3)
export type MagneticPolarity = 'north' | 'south';

// Pure helper: validate magnetic polarity
export function isValidPolarity(p: MagneticPolarity): boolean {
  return ['north', 'south'].includes(p);
}

// Pure helper: compute force direction based on polarities
export function magneticForce(p1: MagneticPolarity, p2: MagneticPolarity): 'attract' | 'repel' {
  if (p1 === p2) return 'repel';
  return 'attract';
}

// GameModule implementation for Magnetron
// Maps to 'magnetron' TrialId since magnetron is a polarity/object routing puzzle
export class MagnetronModule implements GameModule {
  public readonly id = 'bounce' as const;
  public readonly name = 'Magnetron' as const;
  public readonly description = 'Polarity magnetic blocks: attract or repel objects to slide onto switches';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private blocks = new Map<string, THREE.Mesh>();
  private switches = new Map<string, THREE.Mesh>();
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo blocks and switches
    // Block with north polarity
    const blockGeo = new THREE.BoxGeometry(1, 1, 1);
    const blockMat = new THREE.MeshStandardMaterial({ color: 0xff0000 });
    const block = new THREE.Mesh(blockGeo, blockMat);
    block.position.set(0, 0.5, 0);
    this.blocks.set('block-north', block);
    this.scene.add(block);

    // Switch activated by north polarity
    const switchGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 8);
    const switchMat = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
    const sw = new THREE.Mesh(switchGeo, switchMat);
    sw.position.set(2, 0.5, 0);
    this.switches.set('sw-north', sw);
    this.scene.add(sw);

    // Block with south polarity (repels from north block)
    const block2 = new THREE.Mesh(blockGeo, blockMat);
    block2.position.set(-2, 0.5, 0);
    this.blocks.set('block-south', block2);
    this.scene.add(block2);

    // Switch activated by south polarity
    const sw2 = new THREE.Mesh(switchGeo, switchMat);
    sw2.position.set(-2, 0.5, 2);
    this.switches.set('sw-south', sw2);
    this.scene.add(sw2);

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
    this.blocks.forEach((b) => b.position.set(
      Math.random() * 4 - 2, 0.5, Math.random() * 4 - 2
    ));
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
      activeObjects: this.blocks.size + this.switches.size,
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