import { dbAll, dbSet, type StoreName } from './db';

const STORES: StoreName[] = [
  'profile',
  'progression',
  'srs-cards',
  'lesson-history',
  'dialogue-state',
  'settings',
];

export interface BackupBundle {
  version: 1;
  exportedAt: string;
  data: Record<StoreName, Array<{ key: string; value: unknown }>>;
}

export async function exportAll(): Promise<BackupBundle> {
  const data = {} as BackupBundle['data'];
  for (const store of STORES) {
    data[store] = await dbAll<unknown>(store);
  }
  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export async function importAll(bundle: BackupBundle): Promise<void> {
  if (bundle.version !== 1) throw new Error(`Unsupported backup version: ${bundle.version}`);
  for (const store of STORES) {
    const entries = bundle.data[store] ?? [];
    for (const { key, value } of entries) {
      await dbSet(store, key, value);
    }
  }
}
