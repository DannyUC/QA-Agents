import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /pet/{petId}/uploadImage', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 200
  });

  test('Verify petId is not provided in the request', async ({ }) => {
    // Hint: Use a request body as follows:
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (missing petId)
  });

  test('Verify petId is null in the request', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId is an integer instead of a string', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId exceeds maximum length', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId is below minimum length', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId contains special characters', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId is in an incorrect format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid petId)
  });

  test('Verify petId is not a required field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (missing petId)
  });

  test('AdditionalMetadata field is missing', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   file: file (optional)
    // Expected status code: 400 (missing additionalMetadata)
  });

  test('AdditionalMetadata field is null', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid additionalMetadata)
  });

  test('AdditionalMetadata field is not a string', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid additionalMetadata)
  });

  test('AdditionalMetadata field exceeds maxLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid additionalMetadata)
  });

  test('AdditionalMetadata field is below minLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid additionalMetadata)
  });

  test('AdditionalMetadata field does not match specified format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid additionalMetadata)
  });

  test('Empty file field', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field with integer value', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field with special characters', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field exceeding maxLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field below minLength', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field with invalid format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    //   file: file (optional)
    // Expected status code: 400 (invalid file)
  });

  test('File field missing when required', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required)
    //   additionalMetadata: string (optional)
    // Expected status code: 400 (missing file)
  });

});