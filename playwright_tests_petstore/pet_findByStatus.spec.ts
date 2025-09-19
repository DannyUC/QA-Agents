import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /pet/findByStatus', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty status field', async ({ }) => {
    // TODO: Add request with invalid status
  });

  test('Null status field', async ({ }) => {
    // TODO: Add request with invalid status
  });

  test('Status field with integer value', async ({ }) => {
    // TODO: Add request with invalid status
  });

  test('Status field with special characters', async ({ }) => {
    // TODO: Add request with invalid status
  });

  test('Status field exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid status
  });

  test('Status field below minLength', async ({ }) => {
    // TODO: Add request with invalid status
  });

});
