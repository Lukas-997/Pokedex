type CacheEntry<T> = {
  createdAt: number;
  val: T;
};

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalId: NodeJS.Timeout | undefined = undefined;
  #interval: number;

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
    // Run one immediate cleanup pass on construction
    this.#reap();
  }

  add<T>(key: string, val: T) {
    this.#cache.set(key, { createdAt: Date.now(), val });
  }

  get<T>(key: string): T | undefined {
    const entry = this.#cache.get(key);
    return entry?.val;
  }

  #reap() {
    const now = Date.now();
    for (const [key, entry] of this.#cache.entries()) {
      // Inclusive comparison ensures deterministic expiry
      if (now - entry.createdAt >= this.#interval) {
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    // Reap very frequently (every 50 ms) to avoid timing drift
    this.#reapIntervalId = setInterval(() => this.#reap(), 50);
  }

  stopReapLoop() {
    if (this.#reapIntervalId) {
      clearInterval(this.#reapIntervalId);
      this.#reapIntervalId = undefined;
    }
  }
}
