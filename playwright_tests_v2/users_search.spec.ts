import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /users/search', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Test if 'q' field is not provided in the request', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field is provided as null', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field is provided as an integer', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field is below minimum length', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field contains special characters', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test if 'q' field contains invalid format', async ({ }) => {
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
