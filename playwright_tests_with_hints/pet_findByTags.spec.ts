import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /pet/findByTags', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Expected status code: 200
    // TODO: Add request and assertions here
  });

  test('Verify that sending a null value for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (null value)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending an empty string for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (empty string)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a number for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (number)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a boolean value for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (boolean)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string longer than the maxLength for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (string longer than maxLength)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string shorter than the minLength for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (string shorter than minLength)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string with invalid format for tags field returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (invalid format)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

  test('Verify that not sending tags field when it is required returns an error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   tags: array (format: string[], required)
    // Missing or invalid field: tags (not sent)
    // Expected status code: 400
    // TODO: Add request with invalid tags
  });

});