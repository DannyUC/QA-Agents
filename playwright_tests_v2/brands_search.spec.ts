import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /brands/search', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing 'q' field in request', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Empty 'q' field in request', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Invalid data type for 'q' field', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Exceeding maxLength for 'q' field', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Below minLength for 'q' field', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Invalid format for 'q' field', async ({ }) => {
    // TODO: Add request with invalid q
  });

});
