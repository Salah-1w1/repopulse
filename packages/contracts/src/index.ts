export type ApiError = {
  error: { code: string; message: string; requestId?: string };
};
export type HealthResponse = { status: "ok"; database: "ready" };
export type ProviderId = string;
export type AttemptNumber = number;

const CANONICAL_DECIMAL_PROVIDER_ID = /^(?:0|[1-9]\d*)$/;

export function parseProviderId(raw: unknown): ProviderId {
  if (typeof raw !== "string" || !CANONICAL_DECIMAL_PROVIDER_ID.test(raw)) {
    throw new TypeError(
      "Provider ID must be a canonical nonnegative decimal string from a lossless JSON parser",
    );
  }
  BigInt(raw);
  return raw;
}

export function providerIdToBigInt(raw: unknown): bigint {
  return BigInt(parseProviderId(raw));
}
export interface ProviderRun {
  id: ProviderId;
  latestAttemptNumber: AttemptNumber;
}
export interface ProviderJob {
  id: ProviderId;
  name: string;
  conclusion: string | null;
}
export interface WorkflowProvider {
  listRecentRuns(repositoryId: ProviderId, limit: 10): Promise<ProviderRun[]>;
  listJobsForAttempt(
    repositoryId: ProviderId,
    runId: ProviderId,
    attemptNumber: AttemptNumber,
  ): Promise<ProviderJob[]>;
}
