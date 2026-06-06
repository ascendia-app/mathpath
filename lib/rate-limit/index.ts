import "server-only";

import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export type RateLimitBucket = "diagnosis" | "similar" | "weakness";

const limits: Record<RateLimitBucket, number> = {
  diagnosis: 20,
  similar: 20,
  weakness: 20,
};

const redis = process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  ? new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    })
  : null;

const limiters = new Map<RateLimitBucket, Ratelimit>();

function getLimiter(bucket: RateLimitBucket) {
  if (!redis) {
    return null;
  }

  const cached = limiters.get(bucket);
  if (cached) {
    return cached;
  }

  const limiter = new Ratelimit({
    redis,
    limiter: Ratelimit.slidingWindow(limits[bucket], "1 h"),
    prefix: `p3-diagnosis:${bucket}`,
    analytics: true,
  });

  limiters.set(bucket, limiter);
  return limiter;
}

export async function checkRateLimit(bucket: RateLimitBucket, identifier = "anonymous") {
  const limiter = getLimiter(bucket);

  if (!limiter) {
    return { success: true, remaining: limits[bucket], reset: Date.now() + 3600000 };
  }

  try {
    return await limiter.limit(identifier);
  } catch {
    return { success: true, remaining: limits[bucket], reset: Date.now() + 3600000 };
  }
}

export function rateLimitMessage(bucket: RateLimitBucket) {
  const label = bucket === "diagnosis" ? "diagnosis requests" : bucket === "similar" ? "similar generations" : "weakness analyses";
  return `You have reached the limit of 20 ${label} per hour. Please try again shortly.`;
}
