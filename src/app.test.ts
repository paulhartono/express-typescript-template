import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app, { getUsedPipeline, pipeline1 } from './app';

describe('Status Endpoint', () => {
  it('give right output', async () => {
    const result = getUsedPipeline(pipeline1);
    expect(result).toEqual([
      { start: new Date('2025-10-21 08:00:00'), end: new Date('2025-10-21 10:30:00') },
      { start: new Date('2025-10-21 11:00:00'), end: new Date('2025-10-21 13:00:00') },
    ]);
  });
});
