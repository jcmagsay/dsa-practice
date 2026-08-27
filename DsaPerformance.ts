export interface PerformanceCase<A extends unknown[], R> {
  name: string;
  size: string;
  timeoutMs: number;
  createInput: () => A;
  validate: (result: R, input: A) => boolean;
  iterations?: number;
  benchmark?: {
    baselineSize: string;
    createBaselineInput: () => A;
    maxGrowthRatio: number;
    inputScaleRatio?: number;
  };
}

export interface PerformanceSpec<A extends unknown[] = unknown[], R = unknown> {
  id: number;
  expectedTime: string;
  expectedSpace?: string;
  rationale: string;
  cases: PerformanceCase<A, R>[];
}
