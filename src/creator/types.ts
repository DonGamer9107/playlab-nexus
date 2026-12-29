export type PlatformType = 'static' | 'moving' | 'rotating' | 'breakable';

export type TemplateType = 'parkour' | 'maze' | 'racing' | 'puzzle';

export interface PartDef {
  id: string;
  type: PlatformType;
  position: [number, number, number];
  rotation?: [number, number, number];
  color?: string;
}

export interface TemplateDef {
  id: string;
  name: string;
  templateType: TemplateType;
  parts: PartDef[];
  budget: number;
  description: string;
}

export interface ValidationError {
  partId: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}

// Creator Lab V1 type definitions
// Snap-grid editor types, part validators, template schemas