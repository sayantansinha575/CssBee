export interface ExtensionSessionPayload {
  access_token: string;
  refresh_token?: string | null;
  expires_at?: number | null;
  user?: {
    id?: string;
    email?: string | null;
  } | null;
}

export interface ExtensionConfigPayload {
  apiBaseUrl: string;
  appBaseUrl: string;
  supabaseUrl: string;
  supabaseAnonKey: string;
}

interface ChromeRuntimeApi {
  sendMessage: (
    extensionId: string,
    message: unknown,
    callback?: (response: unknown) => void
  ) => void;
  lastError?: { message?: string };
}

function getChromeRuntime(): ChromeRuntimeApi | null {
  const win = window as unknown as { chrome?: { runtime?: ChromeRuntimeApi } };
  return win.chrome?.runtime?.sendMessage ? win.chrome.runtime : null;
}

export function getExtensionIdFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('ext_id');
  if (id) {
    try {
      sessionStorage.setItem('cssbee_ext_id', id);
    } catch {
      // Ignore storage failures
    }
    return id;
  }
  try {
    return sessionStorage.getItem('cssbee_ext_id');
  } catch {
    return null;
  }
}

export function syncSessionToExtension(
  extensionId: string,
  session: ExtensionSessionPayload,
  config?: Partial<ExtensionConfigPayload>
): Promise<{ ok: boolean; error?: string }> {
  return new Promise((resolve) => {
    const runtime = getChromeRuntime();
    if (!runtime) {
      resolve({ ok: false, error: 'chrome_runtime_unavailable' });
      return;
    }
    runtime.sendMessage(
      extensionId,
      { type: 'CSSBEE_SET_SESSION', session, config },
      (res) => {
        if (runtime.lastError) {
          resolve({ ok: false, error: runtime.lastError.message || 'extension_unreachable' });
          return;
        }
        resolve((res as { ok: boolean; error?: string }) || { ok: false });
      }
    );
  });
}

export function signOutExtension(extensionId: string): Promise<boolean> {
  return new Promise((resolve) => {
    const runtime = getChromeRuntime();
    if (!runtime) {
      resolve(false);
      return;
    }
    runtime.sendMessage(extensionId, { type: 'CSSBEE_SIGN_OUT' }, (res) => {
      if (runtime.lastError) {
        resolve(false);
        return;
      }
      resolve(Boolean((res as { ok?: boolean })?.ok));
    });
  });
}
