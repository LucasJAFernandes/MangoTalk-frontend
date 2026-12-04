interface RateLimitState {
  count: number;
  resetTime: number;
}

const WINDOW_MS = 60 * 1000; // 1 minuto
const MAX_ATTEMPTS = 5;

const limits = new Map<string, RateLimitState>();

export function useRateLimit(identifier: string) {
  const isLimited = () => {
    const now = Date.now();
    const state = limits.get(identifier);

    if (!state) return false;
    if (now > state.resetTime) {
      limits.delete(identifier);
      return false;
    }
    return state.count >= MAX_ATTEMPTS;
  };

  const recordAttempt = () => {
    const now = Date.now();
    const state = limits.get(identifier) || { count: 0, resetTime: now + WINDOW_MS };

    if (now > state.resetTime) {
      state.count = 1;
      state.resetTime = now + WINDOW_MS;
    } else {
      state.count += 1;
    }
    limits.set(identifier, state);
  };

  const reset = () => {
    limits.delete(identifier);
  };

  return { isLimited, recordAttempt, reset, maxAttempts: MAX_ATTEMPTS };
}
