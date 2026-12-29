import { TemplateDef, ValidationResult, PartDef, TemplateType } from './types';

// Creator Lab V1 storage - localStorage versioned persistence
// Saves creator levels with versioning and backup support

const STORAGE_KEY = 'playlab_creator_levels_v1';
const BACKUP_KEY = 'playlab_creator_levels_v1_backup';

export const loadLevels = (): TemplateDef[] => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized === null) return [];
    const data = JSON.parse(serialized);
    // Basic v1 deserialization
    return data.levels ? data.levels.map((l: any) => ({
      id: l.id,
      name: l.name,
      templateType: l.templateType,
      parts: l.parts,
      budget: l.budget,
      description: l.description,
    })) : [];
  } catch (e) {
    // Corrupt storage - return empty and try backup
    try {
      const backup = localStorage.getItem(BACKUP_KEY);
      if (!backup) return [];
      localStorage.removeItem(STORAGE_KEY);
      return JSON.parse(backup)?.levels || [];
    } catch {
      return [];
    }
  }
};

export const saveLevels = (levels: TemplateDef[]): void => {
  try {
    const serialized = JSON.stringify({ levels });
    localStorage.setItem(STORAGE_KEY, serialized);
    // Create backup copy
    localStorage.setItem(BACKUP_KEY, serialized);
  } catch (e) {
    // Quota exceeded or private mode - warn user
    console.warn('Could not save creator levels locally:', e);
  }
};

export const addLevel = (level: TemplateDef): void => {
  const levels = loadLevels();
  // Check for duplicate id
  if (levels.some(l => l.id === level.id)) {
    console.warn(`Level with id "${level.id}" already exists`);
    return;
  }
  levels.push(level);
  saveLevels(levels);
};

export const removeLevel = (levelId: string): void => {
  const levels = loadLevels().filter(l => l.id !== levelId);
  saveLevels(levels);
};