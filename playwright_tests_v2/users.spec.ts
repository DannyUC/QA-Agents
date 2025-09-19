import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /users', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Test: Verify that sending a string value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: Verify that sending a float value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: Verify that sending a negative integer value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: Verify that sending a value exceeding the maximum integer value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: Verify that sending a value below the minimum integer value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: Verify that not sending a value for 'page' returns an error', async ({ }) => {
    // TODO: Add request with invalid page
  });

});
