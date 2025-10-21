import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

export type Task = {
  start: Date;
  end: Date;
};

export const pipeline1 = [
  { start: new Date('2025-10-21 08:00:00 UTC'), end: new Date('2025-10-21 09:00:00 UTC') },

  { start: new Date('2025-10-21 09:00:00 UTC'), end: new Date('2025-10-21 10:30:00 UTC') },
  { start: new Date('2025-10-21 09:00:00 UTC'), end: new Date('2025-10-21 10:00:00 UTC') },
  { start: new Date('2025-10-21 10:00:00 UTC'), end: new Date('2025-10-21 10:30:00 UTC') },
  { start: new Date('2025-10-21 11:00:00 UTC'), end: new Date('2025-10-21 13:00:00 UTC') },

  { start: new Date('2025-10-21 11:00:00 UTC'), end: new Date('2025-10-21 12:00:00 UTC') },
];

export function getUsedPipeline(task: Task[]): Task[] {
  // sort
  const sortedTimes = task.sort((a, b) => {
    if (a.start < b.start) return -1;
    else if (b.start < a.start) return 1;
    else return 0;
  });
  console.log('sorted = ', sortedTimes);
  // loop
  let base = 0;
  let minStart: Date = task[base].start;
  let maxEnd: Date = task[base].end;

  const result = [];
  let startFresh = true;
  for (let i = 1; i < task.length; i++) {
    // if (task[i].end <= maxEnd) continue;

    // find the max ending time
    if (task[i].start <= maxEnd) {
      if (task[i].end > maxEnd) {
        maxEnd = task[i].end;
      }
    } else {
      result.push({ start: minStart, end: maxEnd });
      console.log('phase result ', result);

      // if (task[i].start <= maxEnd || task[i].end <= maxEnd) {
      //   continue;
      // }

      minStart = task[i].start;
      maxEnd = task[i].end;
    }
  }

  result.push({ start: minStart, end: maxEnd });
  console.log('final = ', result);
  return result;
}

getUsedPipeline(pipeline1);

const app: Express = express();
const port = process.env.PORT || 3000;

app.get('/status', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`⚡️[server]: Server is running at http://localhost:${port}`);
  });
}

export default app;
