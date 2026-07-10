type CacheEntry<T> = {
  value: T;
  expiresAt: number;
};

class MemoryCache {
  private store = new Map<string, CacheEntry<unknown>>();

  async getOrSet<T>(key: string, ttlSeconds: number, loader: () => Promise<T>): Promise<T> {
    const current = this.store.get(key);
    const now = Date.now();
    if (current && current.expiresAt > now) {
      return current.value as T;
    }

    const value = await loader();
    this.store.set(key, {
      value,
      expiresAt: now + ttlSeconds * 1000
    });
    return value;
  }

  invalidate(prefix?: string) {
    if (!prefix) {
      this.store.clear();
      return;
    }

    for (const key of this.store.keys()) {
      if (key.startsWith(prefix)) {
        this.store.delete(key);
      }
    }
  }
}

export const cache = new MemoryCache();
