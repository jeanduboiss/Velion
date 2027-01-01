const MAX_KEYS = 5000

/**
 * Sliding-window limiter kept in memory. Each server instance counts on its own, so this
 * slows down a flood from one address; it is not a guarantee across instances.
 */
export function createRateLimiter({ limit, windowMs }: { limit: number; windowMs: number }) {
    const hits = new Map<string, number[]>()

    return function allow(key: string, now = Date.now()): boolean {
        const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs)
        if (recent.length >= limit) {
            hits.set(key, recent)
            return false
        }
        // Re-inserting keeps the map ordered by last use, so the first key is always the stalest.
        hits.delete(key)
        hits.set(key, [...recent, now])
        if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value as string)
        return true
    }
}
