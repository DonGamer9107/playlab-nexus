import { describe, expect, it } from 'vitest';
import type { ModuleDiagnostics } from '../types';
import { isValidNodeDegree, validateNodeConnections, hasValidPath, countNodes, validateNodeCoords } from '../games/circuitArchitect';

describe('Circuit Architect — Node Degree & Path Validation (CIRC-001)', () => {
  it('start node has degree 1', () => {
    const startNode = { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: ['mid'], collected: false };
    expect(isValidNodeDegree(startNode)).toBe(true);
  });

  it('end node has degree 1', () => {
    const endNode = { id: 'end', x: 2, y: 0, z: 0, kind: 'end' as const, connections: ['mid'], collected: false };
    expect(isValidNodeDegree(endNode)).toBe(true);
  });

  it('straight internal node has degree 2', () => {
    const midNode = {
      id: 'mid',
      x: 1, y: 0, z: 0,
      kind: 'straight' as const,
      connections: ['start', 'end'],
      collected: false,
    };
    expect(isValidNodeDegree(midNode)).toBe(true);
  });

  it('node with 3 connections is valid junction', () => {
    const threeConnNode = {
      ...{ id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['start', 'end'], collected: false },
      connections: ['start', 'end', 'extra'],
    };
    expect(isValidNodeDegree(threeConnNode)).toBe(true);
  });

  it('node with 4 connections is invalid', () => {
    const fourConnNode = {
      ...{ id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['start', 'end'], collected: false },
      connections: ['start', 'end', 'extra1', 'extra2'],
    };
    expect(isValidNodeDegree(fourConnNode, true)).toBe(false);
  });

  it('node with 0 connections is invalid', () => {
    const zeroConnNode = {
      ...{ id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['start', 'end'], collected: false },
      connections: [],
    };
    expect(isValidNodeDegree(zeroConnNode)).toBe(false);
  });

  it('validateNodeConnections catches asymmetric links', () => {
    const nodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: ['mid'], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['end'], collected: false }],
      ['end', { id: 'end', x: 2, y: 0, z: 0, kind: 'end' as const, connections: [], collected: false }],
    ]);
    expect(validateNodeConnections(nodes)).toBe(false);
  });

  it('validateNodeConnections passes symmetric network', () => {
    const nodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: ['mid'], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['start', 'end'], collected: false }],
      ['end', { id: 'end', x: 2, y: 0, z: 0, kind: 'end' as const, connections: ['mid'], collected: false }],
    ]);
    expect(validateNodeConnections(nodes)).toBe(true);
  });

  it('hasValidPath finds path from start to end', () => {
    const nodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: ['mid'], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: ['start', 'end'], collected: false }],
      ['end', { id: 'end', x: 2, y: 0, z: 0, kind: 'end' as const, connections: ['mid'], collected: false }],
    ]);
    expect(hasValidPath(nodes)).toBe(true);
  });

  it('hasValidPath returns false when end missing', () => {
    const nodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: ['mid'], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: [], collected: false }],
    ]);
    expect(hasValidPath(nodes)).toBe(false);
  });

  it('countNodes returns correct count', () => {
    const nodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: [], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: [], collected: false }],
    ]);
    expect(countNodes(nodes)).toBe(2);
  });

  it('validateNodeCoords checks all coordinates', () => {
    const goodNodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: 0, y: 0, z: 0, kind: 'start' as const, connections: [], collected: false }],
      ['mid', { id: 'mid', x: 1, y: 0, z: 0, kind: 'straight' as const, connections: [], collected: false }],
    ]);
    expect(validateNodeCoords(goodNodes)).toBe(true);

    const badNodes = new Map<string, import('../games/circuitArchitect').CircuitNode>([
      ['start', { id: 'start', x: -1, y: 0, z: 0, kind: 'start' as const, connections: [], collected: false }],
    ]);
    expect(validateNodeCoords(badNodes)).toBe(false);
  });
});