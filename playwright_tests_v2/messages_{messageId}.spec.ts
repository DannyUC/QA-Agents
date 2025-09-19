import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /messages/{messageId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Empty 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Invalid type for 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Exceeding maxLength for 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Below minLength for 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Invalid format for 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

});
