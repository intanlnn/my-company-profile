// lib/storage.ts
interface StorageResult {
  key: string;
  value: string;
  shared: boolean;
}

export const storage = {
  async get(key: string, shared: boolean = false): Promise<StorageResult | null> {
    try {
      const storageKey = shared ? `shared_${key}` : `user_${key}`;
      const value = localStorage.getItem(storageKey);
      return value ? { key, value, shared } : null;
    } catch (error) {
      console.error('Storage get error:', error);
      return null;
    }
  },

  async set(key: string, value: string, shared: boolean = false): Promise<StorageResult | null> {
    try {
      const storageKey = shared ? `shared_${key}` : `user_${key}`;
      localStorage.setItem(storageKey, value);
      return { key, value, shared };
    } catch (error) {
      console.error('Storage set error:', error);
      return null;
    }
  },

  async delete(key: string, shared: boolean = false): Promise<{ key: string; deleted: boolean; shared: boolean } | null> {
    try {
      const storageKey = shared ? `shared_${key}` : `user_${key}`;
      localStorage.removeItem(storageKey);
      return { key, deleted: true, shared };
    } catch (error) {
      console.error('Storage delete error:', error);
      return null;
    }
  },

  async list(prefix?: string, shared: boolean = false): Promise<{ keys: string[]; prefix?: string; shared: boolean } | null> {
    try {
      const storagePrefix = shared ? `shared_` : `user_`;
      const fullPrefix = prefix ? `${storagePrefix}${prefix}` : storagePrefix;
      
      const keys: string[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(fullPrefix)) {
          keys.push(key.replace(storagePrefix, ''));
        }
      }
      
      return { keys, prefix, shared };
    } catch (error) {
      console.error('Storage list error:', error);
      return null;
    }
  }
};