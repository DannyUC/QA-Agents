import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /favorites/{favoriteId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Send a favoriteId with a number instead of a string', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

  test('Send a favoriteId with a length greater than the maxLength allowed', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

  test('Send a favoriteId with a length less than the minLength allowed', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

  test('Send a favoriteId with special characters', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

  test('Send a favoriteId with an invalid format', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

  test('Send a request without including the favoriteId field', async ({ }) => {
    // TODO: Add request with invalid favoriteId
  });

});
