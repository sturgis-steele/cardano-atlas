import type { ApiEnvelope, MetricConfidence, MetricSource } from "@/lib/types";

export function envelope<T>(
  data: T,
  options: {
    cacheTtlSeconds: number;
    source: MetricSource | "mixed";
    confidence: MetricConfidence;
  }
): ApiEnvelope<T> {
  return {
    data,
    meta: {
      generatedAt: new Date().toISOString(),
      cacheTtlSeconds: options.cacheTtlSeconds,
      source: options.source,
      confidence: options.confidence
    }
  };
}
