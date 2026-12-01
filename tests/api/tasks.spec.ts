import { test, expect } from '../../src/api/fixtures/api.fixture';

test.describe('Tasks API', () => {

  const taskPayload = {
    title: 'API Testing Assignment',
    description: 'Playwright CRUD testing',
    completed: false,
  };

  test('POST - should create a new task', async ({ tasksClient }) => {

    const response = await tasksClient.create(taskPayload);

    expect(response.status()).toBe(201);

    const responseBody = await response.json();

    expect(responseBody).toMatchObject(taskPayload);
    expect(responseBody.id).toBeDefined();
    expect(typeof responseBody.id).toBe('number');
  });

  test('GET - should retrieve a task by ID', async ({ tasksClient }) => {

    const createResponse = await tasksClient.create(taskPayload);
    expect(createResponse.status()).toBe(201);

    const createdTask = await createResponse.json();

    const response = await tasksClient.getById(createdTask.id);

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toMatchObject({
      id: createdTask.id,
      ...taskPayload,
    });
  });

  test('PUT - should update an existing task', async ({ tasksClient }) => {

    const createResponse = await tasksClient.create(taskPayload);
    expect(createResponse.status()).toBe(201);

    const createdTask = await createResponse.json();

    const updatedPayload = {
      title: 'Updated API Task',
      description: 'Updated description',
      completed: true,
    };

    const response = await tasksClient.update(
      createdTask.id,
      updatedPayload
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody).toMatchObject({
      id: createdTask.id,
      ...updatedPayload,
    });

    const getResponse = await tasksClient.getById(createdTask.id);

    expect(getResponse.status()).toBe(200);

    const persistedTask = await getResponse.json();

    expect(persistedTask).toMatchObject(updatedPayload);
  });

  test('DELETE - should delete an existing task', async ({ tasksClient }) => {

    const createResponse = await tasksClient.create(taskPayload);
    expect(createResponse.status()).toBe(201);

    const createdTask = await createResponse.json();

    const response = await tasksClient.delete(createdTask.id);

    expect(response.status()).toBe(204);

    const getResponse = await tasksClient.getById(createdTask.id);

    expect(getResponse.status()).toBe(404);
  });
});