type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

export function checkRateLimit(key: string, maxPerMinute: number) {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, {
      count: 1,
      resetAt: now + 60_000
    });
    return { allowed: true, remaining: maxPerMinute - 1 };
  }

  if (bucket.count >= maxPerMinute) {
    return { allowed: false, remaining: 0, resetAt: bucket.resetAt };
  }

  bucket.count += 1;
  return { allowed: true, remaining: maxPerMinute - bucket.count, resetAt: bucket.resetAt };
}
