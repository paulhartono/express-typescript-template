import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app, { JiraQuery, searchJira, Task, tasks } from './app';

describe('JIRA QUery task requirements', () => {
  it('when the function is called, and queried based on the types, it returns accordingly ', async () => {
    const query: JiraQuery = { type: 'bug' };

    const results = searchJira(query, tasks);

    expect(results).toEqual([
      {
        type: 'bug',
        title: 'Task 1',
        project: 'project A',
        key: '100',
      },
      {
        type: 'bug',
        title: 'Task 2',
        project: 'project B',
        key: '103',
      },
    ]);
  });

  it('when the function is called, and queried based on the project, it returns accordingly ', async () => {
    const query: JiraQuery = { project: 'project A' };

    const results = searchJira(query, tasks);

    expect(results).toEqual([
      {
        type: 'bug',
        title: 'Task 1',
        project: 'project A',
        key: '100',
      },
      {
        type: 'story',
        title: 'Story 1',
        project: 'project A',
        key: '101',
      },
      {
        type: 'task',
        title: 'Task 1',
        project: 'project A',
        key: '102',
      },
    ]);
  });

  it('when the function is called, and queried based on the key, it returns accordingly ', async () => {
    const query: JiraQuery = { key: '103' };

    const results = searchJira(query, tasks);

    expect(results).toEqual([
      {
        type: 'bug',
        title: 'Task 2',
        project: 'project B',
        key: '103',
      },
    ]);
  });

  it('when the function is called, and queried based on the project and type, it returns accordingly ', async () => {
    const query: JiraQuery = { project: 'Project A', type: 'bug' };

    const results = searchJira(query, tasks);

    expect(results).toEqual([
      {
        type: 'bug',
        title: 'Task 1',
        project: 'project A',
        key: '100',
      },
    ]);
  });

  it('when the function is sorted with lastUpdated asc, it should return collections in asc order  ', async () => {
    const query: JiraQuery = { sort: { lastUpdated: 'asc' } };

    const results = searchJira(query, tasks);

    expect(results).toEqual([
      {
        type: 'task',
        title: 'Task 1',
        project: 'project A',
        key: '102',
        lastUpdated: new Date('2025-01-01'),
      },
      {
        type: 'story',
        title: 'Story 1',
        project: 'project A',
        key: '101',
        lastUpdated: new Date('2025-02-01'),
      },
      {
        type: 'bug',
        title: 'Task 2',
        project: 'project B',
        key: '103',
        lastUpdated: new Date('2025-04-01'),
      },
      {
        type: 'bug',
        title: 'Task 1',
        project: 'project A',
        key: '100',
        lastUpdated: new Date('2025-05-01'),
      },
    ]);
  });
});
