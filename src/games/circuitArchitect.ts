import * as THREE from 'three';
import type { GameContext, GameModule, Medal, TrialResult, ModuleDiagnostics } from '../types';

// Circuit node types for grid-based routing puzzle
// Node IDs use explicit string format to avoid template literal issues with vitest types
export type NodeId = string;

export interface CircuitNode {
  id: NodeId;
  x: number;
  y: number;
  z: number;
  kind: 'start' | 'end' | 'straight' | 'turn' | 'cross' | 'branch';
  connections: NodeId[]; // IDs of connected neighbors (up to 4: ±x, ±z)
  collected: boolean;
}

// Circuit path segment for pure logic validation
export interface CircuitSegment {
  from: NodeId;
  to: NodeId;
  direction: 'x+' | 'x-' | 'z+' | 'z-';
  length: number; // number of grid steps
}

// Pure helper: validate that a circuit node has valid degree (1 for start/end, 2-3 for junctions)
export function isValidNodeDegree(node: CircuitNode, allowStartEnd: boolean = true): boolean {
  if (node.kind === 'start' || node.kind === 'end') {
    return allowStartEnd && node.connections.length === 1;
  }
  // internal nodes must have 2 or 3 connections (4 would be a cross which is over-degree)
  return node.connections.length >= 2 && node.connections.length <= 3;
}

// Pure helper: validate that all connections from a node reference existing nodes
export function validateNodeConnections(nodes: Map<NodeId, CircuitNode>): boolean {
  for (const node of nodes.values()) {
    for (const connId of node.connections) {
      if (!nodes.has(connId)) return false;
      const conn = nodes.get(connId)!;
      // Symmetry check: if A connects to B, B must connect to A
      if (!conn.connections.includes(node.id)) return false;
    }
  }
  return true;
}

// Pure helper: check that start and end nodes exist and are reachable via valid path
export function hasValidPath(nodes: Map<NodeId, CircuitNode>): boolean {
  if (!nodes.has('start') || !nodes.has('end')) return false;

  // BFS from start to find end
  const start = nodes.get('start')!;
  const visited = new Set<NodeId>();
  const queue: NodeId[] = [start.id];

  while (queue.length > 0) {
    const currentId = queue.shift()!;
    if (visited.has(currentId)) continue;
    visited.add(currentId);

    const current = nodes.get(currentId);
    if (!current) continue;

    if (current.id === 'end') return true;

    for (const connId of current.connections) {
      if (!visited.has(connId)) {
        queue.push(connId);
      }
    }
  }
  return false;
}

// Pure helper: count total nodes and validate board bounds
export function countNodes(nodes: Map<NodeId, CircuitNode>): number {
  return nodes.size;
}

// Pure helper: validate that all node coordinates are non-negative integers
export function validateNodeCoords(nodes: Map<NodeId, CircuitNode>): boolean {
  for (const node of nodes.values()) {
    if (!Number.isInteger(node.x) || node.x < 0) return false;
    if (!Number.isInteger(node.y) || node.y < 0) return false;
    if (!Number.isInteger(node.z) || node.z < 0) return false;
  }
  return true;
}

// GameModule implementation for Circuit Architect
// Uses 'skybound' TrialId as the expansion concept maps to the core trial system
export class CircuitArchitectModule implements GameModule {
  public readonly id = 'skybound' as const;
  public readonly name = 'Circuit Architect' as const;
  public readonly description = 'Grid-based circuit routing puzzle: connect start to end without crossing wires';

  private ctx!: GameContext;
  private scene: THREE.Scene = new THREE.Scene();
  private camera!: THREE.PerspectiveCamera;
  private avatar!: import('../hub/nexusHub').ExplorerAvatar;

  private nodes = new Map<NodeId, CircuitNode>();
  private segments: CircuitSegment[] = [];
  private playerPos = new THREE.Vector3(0, 0.5, 0);
  private yaw = 0;
  private pitch = 0.26;
  private grounded = false;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private running = false;
  private paused = false;
  private completed = false;
  private result: TrialResult | null = null;
  private elapsedMs = 0;
  private disposed = false;

  public create(context: GameContext): void {
    this.ctx = context;
    // Initialize with minimal demo nodes using proper NodeId format
    this.nodes.set('0-0-0', {
      id: '0-0-0',
      x: 0, y: 0, z: 0,
      kind: 'start',
      connections: ['1-0-0'],
      collected: false,
    });
    this.nodes.set('1-0-0', {
      id: '1-0-0',
      x: 1, y: 0, z: 0,
      kind: 'straight',
      connections: ['0-0-0', '2-0-0'],
      collected: false,
    });
    this.nodes.set('2-0-0', {
      id: '2-0-0',
      x: 2, y: 0, z: 0,
      kind: 'end',
      connections: ['1-0-0'],
      collected: false,
    });

    this.segments = [{
      from: '0-0-0',
      to: '1-0-0',
      direction: 'z+',
      length: 1,
    }, {
      from: '1-0-0',
      to: '2-0-0',
      direction: 'z+',
      length: 1,
    }];

    this.scene.background = new THREE.Color(0x1a1a2e);
  }

  public mount(): void {
    // Called when module is mounted onto the hub
    this.running = true;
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
    this.nodes.clear();
    this.segments = [];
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
    // Handle circuit-specific actions (e.g., 'reset', 'toggle')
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