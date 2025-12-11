import { describe, it, expect, vi } from 'vitest';
import request from 'supertest';
import app from './app';
import { beforeEach } from 'node:test';
import { createMicroBathJob, MicroBatchInstance } from './createMicroBatchJob';
import type { Job, MicroBathJobConfig } from './types';

describe('createMicroBatch', () => {
  let microInstance: MicroBatchInstance;

  async function customFunc(text: string[]) {
    Promise.resolve(text.forEach((t) => console.log(t)));
  }

  const config: MicroBathJobConfig<string> = {
    size: 2,
    interval: 500,
    processBatch: customFunc,
  };

  beforeEach(() => {
    // microInstance = createMicroBathJob(config);
    // vi.useFakeTimers();
  });

  it('should submit correctly', async () => {
    microInstance = createMicroBathJob(config);
    vi.useFakeTimers();

    const mockCustomFunction = vi.spyOn(customFunc);

    microInstance.submit('entry1');
    microInstance.submit('entry2');
    microInstance.submit('entry3');
    expect(customFunc).toHaveBeenLastCalledWith(['entry1', 'entry2']);
    vi.advanceTimersByTime(500);
    expect(customFunc).toHaveBeenLastCalledWith(['entry3']);
    vi.advanceTimersByTime(500);
    expect(customFunc).toHaveBeenCalledTimes(2);
  });
});
