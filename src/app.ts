import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';

dotenv.config();

export type Task = {
  type: 'bug' | 'story' | 'task';
  title: string;
  key: string;
  project: string;
  lastUpdated: Date;
};

export type JiraQuery = {
  type?: 'bug' | 'story' | 'task';
  project?: string;
  key?: string;
  sort?: JiraSort;
};

export type JiraSort = {
  lastUpdated: 'asc' | 'desc';
};

export const tasks: Task[] = [
  {
    type: 'bug',
    title: 'Task 1',
    project: 'project A',
    key: '100',
    lastUpdated: new Date('2025-05-01'),
  },
  {
    type: 'story',
    title: 'Story 1',
    project: 'project A',
    key: '101',
    lastUpdated: new Date('2025-02-01'),
  },
  {
    type: 'task',
    title: 'Task 1',
    project: 'project A',
    key: '102',
    lastUpdated: new Date('2025-01-01'),
  },
  {
    type: 'bug',
    title: 'Task 2',
    project: 'project B',
    key: '103',
    lastUpdated: new Date('2025-04-01'),
  },
];

export function searchJira(query: JiraQuery, tasks: Task[]): Task[] {
  let results = [...tasks] as Task[];

  if (query.type) {
    results = tasks.filter((t) => t.type.toLowerCase() === query.type!.toLowerCase());
  }

  if (query.project !== undefined && query.project.length > 0) {
    results = results.filter((t) => t.project.toLowerCase() === query.project!.toLowerCase());
  }

  if (query.key) {
    results = results.filter((t) => t.key.toLowerCase() === query.key!.toLowerCase());
  }

  // do the sort here
  results.sort((task1, task2) => {
    if (task1.lastUpdated < task2.lastUpdated) {
      return query.sort?.lastUpdated === 'asc' ? -1 : 1;
    } else if (task1.lastUpdated > task2.lastUpdated) {
      return query.sort?.lastUpdated === 'asc' ? 1 : -1;
    }
    // date must be equal
    return 0;
  });

  console.log('');
  console.log(' RESULTS === ', results);

  return results;
}

searchJira({ sort: { lastUpdated: 'desc' } } as JiraQuery, tasks);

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
