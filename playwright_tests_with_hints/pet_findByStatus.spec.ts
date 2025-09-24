import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /pet/findByStatus', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Expected status code: 200
  });

  test('Empty status field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Missing field: status
    // Expected status code: 400
  });

  test('Null status field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Invalid field: status (null)
    // Expected status code: 400
  });

  test('Status field with integer value', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Invalid field: status (integer)
    // Expected status code: 400
  });

  test('Status field with special characters', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Invalid field: status (special characters)
    // Expected status code: 400
  });

  test('Status field exceeding maxLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Invalid field: status (exceeding maxLength)
    // Expected status code: 400
  });

  test('Status field below minLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   status: array (format: ["available", "pending", "sold"], required)
    // Invalid field: status (below minLength)
    // Expected status code: 400
  });

});