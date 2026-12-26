export type ApiError = { error: { code: string; message: string; requestId?: string } };
export type HealthResponse = { status: "ok"; database: "ready" };
export type ProviderId = string;
export type AttemptNumber = number;
export interface ProviderRun { id: ProviderId; latestAttemptNumber: AttemptNumber }
export interface ProviderJob { id: ProviderId; name: string; conclusion: string | null }
export interface WorkflowProvider { listRecentRuns(repositoryId: ProviderId, limit: 10): Promise<ProviderRun[]>; listJobsForAttempt(repositoryId: ProviderId, runId: ProviderId, attemptNumber: AttemptNumber): Promise<ProviderJob[]> }
