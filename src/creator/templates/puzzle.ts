import { TemplateDef, PartDef, TemplateType, ValidationResult, ValidationError } from '../types';

// Creator Lab V1 - Puzzle Builder Template
// Allowed parts: block, button, gate, movable object, goal
// Validator: state-space solver confirms goal reachable within budget

export const puzzleTemplate: TemplateDef = {
  id: 'puzzle-default',
  name: 'Puzzle Default',
  templateType: 'puzzle',
  parts: [
    {
      id: 'block-1',
      type: 'static',
      position: [0, 0, 0],
      color: '#ff0000',
    },
    {
      id: 'button-1',
      type: 'static',
      position: [5, 0, 0],
      color: '#ffff00',
    },
    {
      id: 'gate',
      type: 'static',
      position: [10, 0, 0],
      color: '#00ff00',
    },
    {
      id: 'goal',
      type: 'static',
      position: [15, 0, 0],
      color: '#0000ff',
    },
  ],
  budget: 100,
  description: 'Build a puzzle with state-space solver-verified goal reachability',
};