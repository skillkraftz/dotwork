// When the Library was last backed up, kept in the browser's local storage (a convenience for the Library window; not part of any file).

export type StampStorage = Pick<Storage, 'getItem' | 'setItem'>;
const KEY = 'dotwork.lastBackup';

export function recordBackup(storage: StampStorage | null, now = new Date()) {
  try { storage?.setItem(KEY, now.toISOString()); } catch { /* blocked: the line just says never */ }
}

/** "Last backup: 3 days ago", "today", or "never — Back up library below". */
export function backupLine(storage: StampStorage | null, now = new Date()): string {
  let t = NaN;
  try { t = Date.parse(storage?.getItem(KEY) ?? ''); } catch { /* none */ }
  if (Number.isNaN(t)) return 'Last backup: never. Back up library, below, to keep a copy outside the browser.';
  const days = Math.floor((now.getTime() - t) / 86_400_000);
  return `Last backup: ${days <= 0 ? 'today' : days === 1 ? '1 day ago' : `${days} days ago`}.`;
}
