/**
 * Persistance locale : wrapper IndexedDB minimaliste avec fallback localStorage.
 *
 * Pas de système de compte. Toute la progression vit sur l'appareil.
 * Export/import JSON disponible pour migration entre appareils.
 */

const DB_NAME = 'sinora-learn';
const DB_VERSION = 2;

export type StoreName =
  | 'profile'
  | 'progression'
  | 'srs-cards'
  | 'lesson-history'
  | 'dialogue-state'
  | 'settings'
  | 'writing-cards';

const STORES: StoreName[] = [
  'profile',
  'progression',
  'srs-cards',
  'lesson-history',
  'dialogue-state',
  'settings',
  'writing-cards',
];

const isBrowser = typeof window !== 'undefined';
const hasIDB = isBrowser && 'indexedDB' in window;

let dbPromise: Promise<IDBDatabase> | null = null;

function openDb(): Promise<IDBDatabase> {
  if (!hasIDB) {
    return Promise.reject(new Error('IndexedDB unavailable'));
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      for (const name of STORES) {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name);
        }
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

  return dbPromise;
}

function lsKey(store: StoreName, key: string): string {
  return `sl:${store}:${key}`;
}

export async function dbGet<T>(store: StoreName, key: string): Promise<T | undefined> {
  if (!isBrowser) return undefined;
  if (!hasIDB) {
    const raw = window.localStorage.getItem(lsKey(store, key));
    return raw ? (JSON.parse(raw) as T) : undefined;
  }
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error);
  });
}

export async function dbSet<T>(store: StoreName, key: string, value: T): Promise<void> {
  if (!isBrowser) return;
  if (!hasIDB) {
    window.localStorage.setItem(lsKey(store, key), JSON.stringify(value));
    return;
  }
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbDelete(store: StoreName, key: string): Promise<void> {
  if (!isBrowser) return;
  if (!hasIDB) {
    window.localStorage.removeItem(lsKey(store, key));
    return;
  }
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readwrite');
    tx.objectStore(store).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function dbKeys(store: StoreName): Promise<string[]> {
  if (!isBrowser) return [];
  if (!hasIDB) {
    const prefix = `sl:${store}:`;
    return Object.keys(window.localStorage)
      .filter((k) => k.startsWith(prefix))
      .map((k) => k.slice(prefix.length));
  }
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAllKeys();
    req.onsuccess = () => resolve(req.result as string[]);
    req.onerror = () => reject(req.error);
  });
}

export async function dbAll<T>(store: StoreName): Promise<Array<{ key: string; value: T }>> {
  if (!isBrowser) return [];
  if (!hasIDB) {
    const prefix = `sl:${store}:`;
    const out: Array<{ key: string; value: T }> = [];
    for (const k of Object.keys(window.localStorage)) {
      if (k.startsWith(prefix)) {
        const raw = window.localStorage.getItem(k);
        if (raw) out.push({ key: k.slice(prefix.length), value: JSON.parse(raw) as T });
      }
    }
    return out;
  }
  const db = await openDb();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(store, 'readonly');
    const obj = tx.objectStore(store);
    const keysReq = obj.getAllKeys();
    const valsReq = obj.getAll();
    tx.oncomplete = () => {
      const keys = keysReq.result as string[];
      const vals = valsReq.result as T[];
      resolve(keys.map((key, i) => ({ key, value: vals[i] as T })));
    };
    tx.onerror = () => reject(tx.error);
  });
}
