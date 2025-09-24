import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /user/{username}', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 200
  });

  test('Empty username field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (missing username)
  });

  test('Null username field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (invalid username)
  });

  test('Username with special characters', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (invalid username)
  });

  test('Username exceeding maximum length', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (invalid username)
  });

  test('Username below minimum length', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (invalid username)
  });

  test('Username with invalid format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (invalid username)
  });

  test('Username not required field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    // Expected status code: 400 (missing username)
  });

});