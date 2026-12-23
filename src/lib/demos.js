// Small, pure models behind the playable demos.

// Rate limiters, matching the three algorithms in rate-limiter-cpp. Times are in seconds.
export function createLimiter(kind, limit = 10, windowSec = 10) {
  if (kind === "token") {
    let tokens = limit, last = null;
    const refill = (t) => { if (last !== null) tokens = Math.min(limit, tokens + ((t - last) * limit) / windowSec); last = t; };
    return {
      allow(t) { refill(t); if (tokens >= 1) { tokens -= 1; return true; } return false; },
      left(t) { refill(t); return Math.floor(tokens + 1e-9); },
    };
  }
  let win = null, count = 0, prev = 0;
  const roll = (t) => {
    const w = Math.floor(t / windowSec);
    if (w !== win) { prev = win !== null && w === win + 1 ? count : 0; count = 0; win = w; }
  };
  const used = (t) => { roll(t); return kind === "fixed" ? count : prev * (1 - (t / windowSec - win)) + count; };
  return {
    allow(t) { if (used(t) + 1 <= limit + 1e-9) { count += 1; return true; } return false; },
    left(t) { return Math.max(0, Math.floor(limit - used(t) + 1e-9)); },
  };
}

// Chance that at least one of n independent attempts succeeds.
export const anySuccess = (p, n) => 1 - (1 - p) ** n;
export const attemptsNeeded = (p, target) => Math.max(1, Math.ceil(Math.log(1 - target) / Math.log(1 - p) - 1e-9));

// Naive Bayes from an even prior, using only the words that were picked.
export function chanceOfAI(picked) {
  let ai = 0.5, human = 0.5;
  picked.forEach(([, a, h]) => { ai *= a; human *= h; });
  return ai / (ai + human);
}
