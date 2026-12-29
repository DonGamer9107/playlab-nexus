import { TemplateDef, PartDef, TemplateType, ValidationResult, ValidationError } from '../types';

// Creator Lab V1 - Racing Layout Template
// Allowed parts: road segment, turn, checkpoint, finish
// Validator: closed/continuous spline validation; vehicle stays on track

export const racingTemplate: TemplateDef = {
  id: 'racing-default',
  name: 'Racing Default',
  templateType: 'racing',
  parts: [
    {
      id: 'road-start',
      type: 'static',
      position: [0, 0, 0],
      color: '#0000ff',
    },
    {
      id: 'turn-1',
      type: 'static',
      position: [10, 0, 0],
      color: '#ffa500',
    },
    {
      id: 'checkpoint-1',
      type: 'static',
      position: [20, 0, 0],
      color: '#ffff00',
    },
    {
      id: 'finish',
      type: 'static',
      position: [30, 0, 0],
      color: '#ffff00',
    },
  ],
  budget: 100,
  description: 'Build a racing layout with closed/continuous spline validation',
};