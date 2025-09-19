import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /user/login', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty username field', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Null username field', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Username with special characters', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Username exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Username below minLength', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Username not in correct format', async ({ }) => {
    // TODO: Add request with invalid username
  });

  test('Username not required field', async ({ }) => {
    // TODO: Add request with invalid username
  });

});
