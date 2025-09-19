import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /pet/{petId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing 'api_key' field', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Empty 'api_key' field', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Invalid data type for 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Exceeding maxLength for 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Below minLength for 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Invalid format for 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Invalid characters in 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Special characters in 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

  test('Leading/trailing spaces in 'api_key'', async ({ }) => {
    // TODO: Add request with invalid api_key
  });

});
