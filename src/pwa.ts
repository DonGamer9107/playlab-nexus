export interface PwaRegisterResult {
  supported: boolean;
  registered: boolean;
  error?: string;
}

export const SW_PATH = './sw.js';

export const isServiceWorkerSupported = (): boolean => {
  return (
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    typeof navigator.serviceWorker?.register === 'function'
  );
};

export const registerPwaServiceWorker = async (
  swPath: string = SW_PATH
): Promise<PwaRegisterResult> => {
  if (!isServiceWorkerSupported()) {
    return { supported: false, registered: false };
  }
  try {
    await navigator.serviceWorker.register(swPath, { scope: './' });
    return { supported: true, registered: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { supported: true, registered: false, error: message };
  }
};
