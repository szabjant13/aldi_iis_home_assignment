
import { test, expect } from '@playwright/test';

test.describe('Basic API test to validate the CI/CD pipeline', () => {

  test('GET - should retrieve a list of posts', async ({ request }) => {
    const response = await request.get(`/posts`);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const responseBody = await response.json();

  });
  
});
