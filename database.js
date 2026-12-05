/* Nexa local database (IndexedDB). Keeps a full copy of app state in a real browser database. */
(function () {
  'use strict';
  const DB_NAME = 'nexa-db';
  const STORE = 'kv';
  const STATE_KEY = 'state';
  let dbPromise = null;

  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE)) db.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function get(key) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readonly');
      const req = tx.objectStore(STORE).get(key);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function set(key, value) {
    const db = await open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(value, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  window.NexaDB = {
    async loadState() {
      try { return await get(STATE_KEY); } catch (e) { return null; }
    },
    async saveState(state) {
      try { await set(STATE_KEY, state); } catch (e) { /* fallback localStorage still active */ }
    }
  };
})();
