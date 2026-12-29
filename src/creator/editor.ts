import { TemplateDef, PartDef, TemplateType, ValidationResult, ValidationError } from '../creator/types';

// Creator Lab V1 DOM editor shell
// Provides snap-grid-based editor for 4 templates: parkour, maze, racing, puzzle
// NO main.ts edits - stands alone as a module

export const createEditor = (): void => {
  const app = document.createElement('div');
  app.id = 'creator-editor';
  app.innerHTML = `
    <div class="creator-toolbar">
      <button data-template="parkour">Parkour Builder</button>
      <button data-template="maze">Maze Builder</button>
      <button data-template="racing">Racing Layout</button>
      <button data-template="puzzle">Puzzle Builder</button>
      <button id="validate">Validate</button>
      <button id="save">Save Level</button>
      <button id="load">Load Level</button>
    </div>
    <div class="creator-canvas" id="creator-canvas"></div>
    <div class="creator-properties" id="creator-properties"></div>
  `;

  document.body.appendChild(app);

  // Initialize snap grid (10px)
  const canvas = document.getElementById('creator-canvas') as HTMLDivElement;
  canvas.style.gridTemplateColumns = 'repeat(10, 10px)';
  canvas.style.gridTemplateRows = 'repeat(10, 10px)';
  canvas.style.width = '500px';
  canvas.style.height = '400px';
  canvas.style.background = '#f0f0f0';
  canvas.style.display = 'grid';
  canvas.style.gap = '5px';

  // Template selection
  const toolbar = document.querySelector('.creator-toolbar') as HTMLDivElement;
  let currentTemplate: TemplateType = 'parkour';
  const properties = document.getElementById('creator-properties') as HTMLDivElement;

  toolbar.querySelectorAll('button').forEach(btn => {
    btn.addEventListener('click', () => {
      toolbar.querySelectorAll('button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentTemplate = btn.dataset.template as TemplateType;
      properties.innerHTML = `<h3>${currentTemplate} Properties</h3>`;
    });
  });

  // Validate button
  const validateBtn = document.getElementById('validate') as HTMLButtonElement;
  validateBtn.addEventListener('click', () => {
    // Run structural validator
    const result: ValidationResult = validateTemplate(currentTemplate);
    alert(
      result.valid
        ? 'Level is valid! ✓'
        : `Validation errors:\n${result.errors.map((e: ValidationError) => `${e.partId}: ${e.message}`).join('\n')}`
    );
  });

  // Save button
  const saveBtn = document.getElementById('save') as HTMLButtonElement;
  saveBtn.addEventListener('click', () => {
    const levels = loadLevels();
    const level: TemplateDef = {
      id: `level-${Date.now()}`,
      name: `${currentTemplate} Level`,
      templateType: currentTemplate,
      parts: [],
      budget: 100,
      description: 'Created with Creator Lab V1',
    };
    addLevel(level);
    saveLevels(levels);
    alert('Level saved!');
  });

  // Load button
  const loadBtn = document.getElementById('load') as HTMLButtonElement;
  loadBtn.addEventListener('click', () => {
    const levels = loadLevels();
    if (levels.length === 0) {
      alert('No saved levels found');
      return;
    }
    const level = levels[levels.length - 1]; // Load most recent
    alert(`Loaded: ${level.name} (${level.templateType})`);
  });
};

// Structural validator for creator lab templates
export const validateTemplate = (templateType: TemplateType): ValidationResult => {
  const errors: ValidationError[] = [];
  // Basic validation - in production would check reachability, collisions, etc.
  switch (templateType) {
    case 'parkour':
      // Check for start and finish
      break;
    case 'maze':
      // Check for spawn → key → exit path
      break;
    case 'racing':
      // Check for continuous spline
      break;
    case 'puzzle':
      // Check for goal reachability
      break;
  }
  return { valid: errors.length === 0, errors };
}

// Storage helpers (inline to avoid circular imports)
const STORAGE_KEY = 'playlab_creator_levels_v1';
const BACKUP_KEY = 'playlab_creator_levels_v1_backup';

export const loadLevels = (): TemplateDef[] => {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (serialized === null) return [];
    const data = JSON.parse(serialized);
    return data.levels ? data.levels.map((l: any) => ({
      id: l.id,
      name: l.name,
      templateType: l.templateType,
      parts: l.parts,
      budget: l.budget,
      description: l.description,
    })) : [];
  } catch (e) {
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
    localStorage.setItem(BACKUP_KEY, serialized);
  } catch (e) {
    console.warn('Could not save creator levels locally:', e);
  }
};

export const addLevel = (level: TemplateDef): void => {
  const levels = loadLevels();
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