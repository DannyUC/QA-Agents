import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /pet/{petId}', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional)
    //   petId: integer (format: int64, required)
    // Expected status code: 200
  });

  test('Missing api_key field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (missing api_key)
  });

  test('Empty api_key field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Invalid data type for api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: number (format: ..., optional)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Exceeding maxLength for api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, maxLength: ...)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Below minLength for api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, minLength: ...)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Invalid format for api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, invalid format)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Invalid characters in api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, invalid characters)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Special characters in api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, special characters)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

  test('Leading/trailing spaces in api_key', async ({ }) => {
    // Hint: Use a request body as follows:
    //   api_key: string (format: ..., optional, leading/trailing spaces)
    //   petId: integer (format: int64, required)
    // Expected status code: 400 (invalid api_key)
  });

});