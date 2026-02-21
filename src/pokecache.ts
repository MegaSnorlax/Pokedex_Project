

export type CacheEntry<T> = {
    createdAt: number,
    val: T,
}

export class Cache {
  #cache = new Map<string, CacheEntry<any>>();
  #reapIntervalID: NodeJS.Timeout | undefined = undefined;
  #interval: number; // interval in milliseconds for timer

  constructor(interval: number) {
    this.#interval = interval;
    this.#startReapLoop();
  }

  add<T>(key: string, val: CacheEntry<T>) {
    this.#cache.set(key, val);
  }

  get<T>(key: string) {
    return this.#cache.get(key);
  }

  #reap(){
    for (const [key, value] of this.#cache) {
      // double check this conditional in practice 
      console.log(`value.createdAt: ${value.createdAt}`);
      if( value.createdAt < Date.now()-this.#interval){
        this.#cache.delete(key);
      }
    }
  }

  #startReapLoop() {
    this.#reapIntervalID = setInterval(
      () => this.#reap(),
      this.#interval
    );
  }
}