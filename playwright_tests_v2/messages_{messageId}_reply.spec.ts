import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /messages/{messageId}/reply', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing 'name' field in request', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Empty 'name' field in request', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Invalid data type for 'name' field', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Exceeding maxLength for 'name' field', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Below minLength for 'name' field', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Invalid format for 'name' field', async ({ }) => {
    // TODO: Add request with invalid name
  });

});
