export type InputContext =
  | 'menu'
  | 'hub'
  | 'skybound'
  | 'loopline'
  | 'cubestack'
  | 'bounce'
  | 'driftcity'
  | 'zombies'
  | 'creator';

export interface InputSnapshot {
  context: InputContext;
  heldKeys: string[];
  suppressedByTextInput: boolean;
  windowFocused: boolean;
}

const GAMEPLAY_SCROLL_KEYS = new Set([
  'Space',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
]);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.isContentEditable) return true;
  return false;
}

/**
 * Central V2.0 InputManager.
 * Owns context routing, text-field suppression, scroll prevention,
 * and guaranteed held-key reset on pause, blur, or tab hide.
 */
export class InputManager {
  private context: InputContext = 'menu';
  private heldKeys = new Set<string>();
  private windowFocused = true;
  private listeners: Array<() => void> = [];
  private disposed = false;

  constructor() {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isEditableTarget(e.target)) return;
      if (this.context !== 'menu' && GAMEPLAY_SCROLL_KEYS.has(e.code)) {
        e.preventDefault();
      }
      this.heldKeys.add(e.code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      this.heldKeys.delete(e.code);
    };

    const onBlur = () => {
      this.windowFocused = false;
      this.clearHeldKeys();
    };

    const onFocus = () => {
      this.windowFocused = true;
    };

    const onVisibility = () => {
      if (document.hidden) {
        this.clearHeldKeys();
      }
    };

    window.addEventListener('keydown', onKeyDown, { passive: false });
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onBlur);
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibility);

    this.listeners.push(() => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibility);
    });
  }

  public setContext(next: InputContext): void {
    if (this.context !== next) {
      this.context = next;
      this.clearHeldKeys();
    }
  }

  public getContext(): InputContext {
    return this.context;
  }

  public isKeyDown(code: string): boolean {
    if (!this.windowFocused) return false;
    return this.heldKeys.has(code);
  }

  public clearHeldKeys(): void {
    this.heldKeys.clear();
  }

  public shouldSuppressGameplay(event: KeyboardEvent): boolean {
    return isEditableTarget(event.target) || this.context === 'menu';
  }

  public getSnapshot(): InputSnapshot {
    return {
      context: this.context,
      heldKeys: Array.from(this.heldKeys),
      suppressedByTextInput: isEditableTarget(document.activeElement),
      windowFocused: this.windowFocused,
    };
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    this.clearHeldKeys();
    for (const cleanup of this.listeners) cleanup();
    this.listeners = [];
  }
}
