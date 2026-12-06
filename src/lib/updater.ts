/** App self-update: checks the latest GitHub release (latest.json) and installs it (Tauri updater plugin). */
import { useSyncExternalStore } from 'react';
import type { Update } from '@tauri-apps/plugin-updater';
import { isTauri } from './net';
import { diag } from './diag';
import { prefs } from './store';

export type UpdateState =
  | { status: 'idle' }
  | { status: 'checking' }
  | { status: 'none'; checkedAt: number }
  | { status: 'available'; version: string; notes?: string }
  | { status: 'downloading'; version: string; progress: number | null }
  | { status: 'error'; error: string };

export const updaterAvailable = isTauri && !import.meta.env.DEV;

let state: UpdateState = { status: 'idle' };
let pending: Update | null = null;
/** The user dismissed the banner for this version. */
let dismissed: string | null = null;
const listeners = new Set<() => void>();

function set(s: UpdateState) {
  state = s;
  listeners.forEach((l) => l());
}

export function useUpdate(): UpdateState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
  );
}

export const isDismissed = (version: string) => dismissed === version;
export function dismissUpdate(version: string) {
  dismissed = version;
  listeners.forEach((l) => l());
}

export async function checkForUpdate(): Promise<void> {
  if (!updaterAvailable || state.status === 'checking' || state.status === 'downloading') return;
  set({ status: 'checking' });
  try {
    const { check } = await import('@tauri-apps/plugin-updater');
    pending = await check({ timeout: 30000 });
    set(pending ? { status: 'available', version: pending.version, notes: pending.body } : { status: 'none', checkedAt: Date.now() });
  } catch (e) {
    diag('mise à jour', `vérification : ${e}`);
    set({ status: 'error', error: String(e) });
  }
}

/** Downloads and installs the update, then restarts the app (on Windows the installer closes the app itself). */
export async function installUpdate(): Promise<void> {
  if (!pending) return;
  const version = pending.version;
  let total = 0;
  let received = 0;
  set({ status: 'downloading', version, progress: null });
  diag('mise à jour', `installation ${version}`);
  try {
    await pending.downloadAndInstall((ev) => {
      if (ev.event === 'Started') total = ev.data.contentLength ?? 0;
      else if (ev.event === 'Progress') {
        received += ev.data.chunkLength;
        set({ status: 'downloading', version, progress: total ? received / total : null });
      }
    });
    const { relaunch } = await import('@tauri-apps/plugin-process');
    await relaunch();
  } catch (e) {
    diag('mise à jour', `installation ${version} : ${e}`);
    set({ status: 'error', error: String(e) });
  }
}

/** Automatic check shortly after startup, then every 6 hours, unless turned off in Settings. */
export function startAutoCheck() {
  if (!updaterAvailable) return;
  const run = () => {
    if (prefs.settings().autoUpdate !== false) void checkForUpdate();
  };
  setTimeout(run, 8000);
  setInterval(run, 6 * 3600 * 1000);
}
