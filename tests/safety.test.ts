import { describe, expect, it, vi } from 'vitest';
import { backupLine, recordBackup } from '../src/library/stamp';
import { Keeper } from '../src/library/keeper';
import { MemoryBackend } from '../src/library/library';

const memory = () => { const d: Record<string, string> = {}; return { getItem: (k: string) => d[k] ?? null, setItem: (k: string, v: string) => { d[k] = v; } }; };

describe('last backup line', () => {
  it('says never, today, and N days ago', () => {
    const s = memory();
    expect(backupLine(s)).toContain('never');
    recordBackup(s, new Date('2026-12-01T10:00:00Z'));
    expect(backupLine(s, new Date('2026-12-01T20:00:00Z'))).toBe('Last backup: today.');
    expect(backupLine(s, new Date('2026-12-02T12:00:00Z'))).toBe('Last backup: 1 day ago.');
    expect(backupLine(s, new Date('2026-12-09T10:00:00Z'))).toBe('Last backup: 8 days ago.');
  });
});

describe('asking the browser to keep the storage', () => {
  it('records the answer of navigator.storage.persist()', async () => {
    vi.stubGlobal('navigator', { storage: { persist: async () => false } });
    const k = new Keeper(new MemoryBackend());
    await k.start();
    expect(k.persisted).toBe(false);
    vi.unstubAllGlobals();
  });
});
