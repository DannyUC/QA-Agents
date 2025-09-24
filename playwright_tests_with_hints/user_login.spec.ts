import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /user/login', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Expected status code: 200
  });

  test('Empty username field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Missing field: username
    // Expected status code: 400
  });

  test('Null username field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

  test('Username with special characters', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

  test('Username exceeding maxLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

  test('Username below minLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

  test('Username not in correct format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

  test('Username not required field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   username: string (format: ..., required)
    //   password: string (format: ..., required)
    // Invalid field: username
    // Expected status code: 400
  });

});