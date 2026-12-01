import { test as base } from '@playwright/test';
import { TasksClient } from '../clients/tasks.client';

type ApiFixtures = {
  tasksClient: TasksClient;
};

export const test = base.extend<ApiFixtures>({
  tasksClient: async ({ request }, use) => {
    const client = new TasksClient(request);

    await use(client);
  },
});

export { expect } from '@playwright/test';