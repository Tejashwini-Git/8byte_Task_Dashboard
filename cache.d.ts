declare class CacheManager {
    private cache;
    set<T>(key: string, data: T, ttlMs: number): void;
    get<T>(key: string): T | null;
    has(key: string): boolean;
    delete(key: string): void;
    clear(): void;
    getStats(): {
        size: number;
        keys: string[];
    };
}
export declare const cacheManager: CacheManager;
export {};
//# sourceMappingURL=cache.d.ts.map