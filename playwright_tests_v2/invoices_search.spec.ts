import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /invoices/search', () => {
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

  test('Invalid data type: string', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Invalid data type: boolean', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Invalid data type: float', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Invalid data type: array', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Invalid data type: object', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Value exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Value below minimum length', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Value is not required but provided', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Value is required but not provided', async ({ }) => {
    // TODO: Add request with invalid page
  });

});
