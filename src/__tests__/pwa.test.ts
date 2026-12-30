import { describe, expect, it, vi, afterEach } from 'vitest';
import { isServiceWorkerSupported, registerPwaServiceWorker, SW_PATH } from '../pwa';

describe('PWA Service Worker helper', () => {
  const originalNavigator = globalThis.navigator;

  afterEach(() => {
    Object.defineProperty(globalThis, 'navigator', {
      value: originalNavigator,
      configurable: true,
    });
  });

  it('reports unsupported when serviceWorker is absent', async () => {
    Object.defineProperty(globalThis, 'navigator', {
      value: {},
      configurable: true,
    });
    expect(isServiceWorkerSupported()).toBe(false);
    const result = await registerPwaServiceWorker();
    expect(result).toEqual({ supported: false, registered: false });
  });

  it('registers the service worker with relative scope when supported', async () => {
    const register = vi.fn().mockResolvedValue({});
    Object.defineProperty(globalThis, 'navigator', {
      value: { serviceWorker: { register } },
      configurable: true,
    });
    expect(isServiceWorkerSupported()).toBe(true);
    const result = await registerPwaServiceWorker();
    expect(register).toHaveBeenCalledWith(SW_PATH, { scope: './' });
    expect(result).toEqual({ supported: true, registered: true });
  });

  it('captures registration errors gracefully without throwing', async () => {
    const register = vi.fn().mockRejectedValue(new Error('SW blocked'));
    Object.defineProperty(globalThis, 'navigator', {
      value: { serviceWorker: { register } },
      configurable: true,
    });
    const result = await registerPwaServiceWorker();
    expect(result).toEqual({
      supported: true,
      registered: false,
      error: 'SW blocked',
    });
  });
});
