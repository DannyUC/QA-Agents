import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /brands', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty name field', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field with special characters', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field below minLength', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field not a string type', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field not meeting format requirements', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field missing in request', async ({ }) => {
    // TODO: Add request with invalid name
  });

});
