import type { Job, MicroBathJobConfig } from './types';

export interface MicroBatchInstance {
  submit(job: Job): void;
  stop(): void;
}

export function createMicroBathJob<JobType>(config: MicroBathJobConfig<Job>): MicroBatchInstance {
  console.log('createMicroBathJob = ', config);
  const queue: Job[] = [];
  const { size, interval, processBatch } = config;

  function batchJob() {
    if (queue.length === 0) return;

    const jobs = queue.splice(0, size);

    processBatch(jobs);
  }

  const timer = setInterval(batchJob, interval);

  function submit(job: Job) {
    console.log('submit = ', job);
    queue.push(job);
  }

  function stop() {
    clearInterval(timer);
  }

  return {
    submit,
    stop,
  };
}
