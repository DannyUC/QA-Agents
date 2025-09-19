import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /categories/search', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Send a null value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Send an integer value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Send a boolean value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Send a string longer than the maxLength for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Send a string shorter than the minLength for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Send a string with invalid format for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Do not include field 'q' in the request', async ({ }) => {
    // TODO: Add request with invalid q
  });

});
