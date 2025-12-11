export type Job = unknown;

export interface MicroBathJobConfig<Job> {
  size: number;
  interval: number;
  processBatch(batch: Job[]): Promise<void>;
}
