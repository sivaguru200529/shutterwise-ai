import type { ExplorePhotoResponseBody } from "../types/explore";

/**
 * Best-effort in-memory sliding-window rate limiter, duplicate-flight lock, and short TTL response cache
 * specifically protecting consolidated vision inference on free-tier quota.
 *
 * SERVERLESS LIMITATION (Vercel Hobby):
 * Ephemeral serverless Node.js instances do NOT share memory across warm/cold containers.
 * This limiter mitigates rapid bursts and accidental duplicate submits within a single instance,
 * rather than acting as a globally synchronized distributed quota store.
 */

export const EXPLORE_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
export const EXPLORE_MAX_REQUESTS_PER_WINDOW = 5; // 5 vision analyses / 10 min per IP
export const EXPLORE_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes per identical photo digest
const EXPLORE_CACHE_MAX_ENTRIES = 20;
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;

interface CacheRecord {
  expiresAt: number;
  response: ExplorePhotoResponseBody;
}

export interface ExploreLimiterState {
  ipTimestamps: Map<string, number[]>;
  inFlightLocks: Set<string>;
  recentCache: Map<string, CacheRecord>;
  lastCleanup: number;
  windowMs: number;
  maxRequestsPerWindow: number;
  cacheTtlMs: number;
}

export function createExploreLimiterState(
  options: {
    windowMs?: number;
    maxRequestsPerWindow?: number;
    cacheTtlMs?: number;
  } = {}
): ExploreLimiterState {
  return {
    ipTimestamps: new Map(),
    inFlightLocks: new Set(),
    recentCache: new Map(),
    lastCleanup: Date.now(),
    windowMs: options.windowMs ?? EXPLORE_RATE_LIMIT_WINDOW_MS,
    maxRequestsPerWindow: options.maxRequestsPerWindow ?? EXPLORE_MAX_REQUESTS_PER_WINDOW,
    cacheTtlMs: options.cacheTtlMs ?? EXPLORE_CACHE_TTL_MS,
  };
}

export const defaultExploreLimiterState = createExploreLimiterState();

function cleanupLimiterState(state: ExploreLimiterState, now: number): void {
  if (now - state.lastCleanup < CLEANUP_INTERVAL_MS) return;
  state.lastCleanup = now;

  for (const [ip, timestamps] of state.ipTimestamps.entries()) {
    const valid = timestamps.filter((ts) => now - ts < state.windowMs);
    if (valid.length === 0) {
      state.ipTimestamps.delete(ip);
    } else {
      state.ipTimestamps.set(ip, valid);
    }
  }

  for (const [key, entry] of state.recentCache.entries()) {
    if (entry.expiresAt <= now) {
      state.recentCache.delete(key);
    }
  }
}

export function checkExploreRateLimit(
  ip: string,
  state: ExploreLimiterState = defaultExploreLimiterState,
  now = Date.now()
): { success: boolean; remaining: number; retryAfterSeconds: number } {
  cleanupLimiterState(state, now);

  const existing = state.ipTimestamps.get(ip) ?? [];
  const active = existing.filter((ts) => now - ts < state.windowMs);

  if (active.length >= state.maxRequestsPerWindow) {
    const oldest = active[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + state.windowMs - now) / 1000)
    );
    state.ipTimestamps.set(ip, active);
    return {
      success: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  active.push(now);
  state.ipTimestamps.set(ip, active);
  return {
    success: true,
    remaining: Math.max(0, state.maxRequestsPerWindow - active.length),
    retryAfterSeconds: 0,
  };
}

export function acquireExploreInFlightLock(
  lockKey: string,
  state: ExploreLimiterState = defaultExploreLimiterState
): { acquired: boolean; release: () => void } {
  if (state.inFlightLocks.has(lockKey)) {
    return {
      acquired: false,
      release: () => {},
    };
  }

  state.inFlightLocks.add(lockKey);
  let released = false;

  return {
    acquired: true,
    release: () => {
      if (!released) {
        released = true;
        state.inFlightLocks.delete(lockKey);
      }
    },
  };
}

export function getCachedExploreResponse(
  cacheKey: string,
  state: ExploreLimiterState = defaultExploreLimiterState,
  now = Date.now()
): ExplorePhotoResponseBody | null {
  const entry = state.recentCache.get(cacheKey);
  if (!entry) return null;

  if (entry.expiresAt <= now) {
    state.recentCache.delete(cacheKey);
    return null;
  }

  return entry.response;
}

export function setCachedExploreResponse(
  cacheKey: string,
  response: ExplorePhotoResponseBody,
  state: ExploreLimiterState = defaultExploreLimiterState,
  now = Date.now()
): void {
  if (state.cacheTtlMs <= 0) return;

  if (state.recentCache.size >= EXPLORE_CACHE_MAX_ENTRIES) {
    const oldestKey = state.recentCache.keys().next().value;
    if (oldestKey) {
      state.recentCache.delete(oldestKey);
    }
  }

  state.recentCache.set(cacheKey, {
    expiresAt: now + state.cacheTtlMs,
    response,
  });
}
