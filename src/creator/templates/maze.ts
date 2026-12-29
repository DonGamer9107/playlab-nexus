import { TemplateDef, PartDef, TemplateType, ValidationResult, ValidationError } from '../types';

// Creator Lab V1 - Maze Builder Template
// Allowed parts: wall, floor, door, switch, key, exit
// Validator: BFS/graph pathfinding verifies spawn → key/switch → exit

export const mazeTemplate: TemplateDef = {
  id: 'maze-default',
  name: 'Maze Default',
  templateType: 'maze',
  parts: [
    {
      id: 'spawn',
      type: 'static',
      position: [0, 0, 0],
      color: '#00ff00',
    },
    {
      id: 'wall-1',
      type: 'static',
      position: [5, 0, 0],
      color: '#ff0000',
    },
    {
      id: 'floor-1',
      type: 'static',
      position: [0, 0, 5],
      color: '#00aaff',
    },
    {
      id: 'key',
      type: 'static',
      position: [10, 0, 0],
      color: '#ffff00',
    },
    {
      id: 'switch',
      type: 'static',
      position: [15, 0, 0],
      color: '#ffa500',
    },
    {
      id: 'exit',
      type: 'static',
      position: [20, 0, 0],
      color: '#00ffff',
    },
  ],
  budget: 100,
  description: 'Build a maze with BFS-verified spawn → key → exit path',
};