import { TemplateDef, PartDef, TemplateType, ValidationResult, ValidationError } from '../types';

// Creator Lab V1 - Parkour Builder Template
// Allowed parts: start, platform, moving platform, checkpoint, finish
// Validator: reachability with max jump/dash envelope; zero impossible gaps

export const parkourTemplate: TemplateDef = {
  id: 'parkour-default',
  name: 'Parkour Default',
  templateType: 'parkour',
  parts: [
    {
      id: 'start',
      type: 'static',
      position: [0, 0, 0],
      color: '#00ff00',
    },
    {
      id: 'platform-1',
      type: 'static',
      position: [10, 0, 0],
      color: '#ffa500',
    },
    {
      id: 'moving-platform',
      type: 'moving',
      position: [20, 0, 0],
      color: '#ff0000',
    },
    {
      id: 'checkpoint',
      type: 'static',
      position: [30, 0, 0],
      color: '#0000ff',
    },
    {
      id: 'finish',
      type: 'static',
      position: [40, 0, 0],
      color: '#ffff00',
    },
  ],
  budget: 100,
  description: 'Build a parkour course with reachable gaps using max jump/dash envelope',
};