import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /store/order', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, required)
    //   petId: integer (format: int64, required)
    //   quantity: integer (format: int32, required)
    //   shipDate: string (format: date-time, required)
    //   status: string (required, enum: placed, approved, delivered)
    //   complete: boolean (optional)
    // Expected status code: 200
  });

  test('Negative test: id field is a string instead of an integer', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: string (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Negative test: id field is a float instead of an integer', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: float (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Negative test: id field is a negative integer', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, required, value: <negative>)
    // Expected status code: 400 (Invalid Order)
  });

  test('Negative test: id field is a zero value', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, required, value: 0)
    // Expected status code: 400 (Invalid Order)
  });

  test('Negative test: id field exceeds maximum integer value', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, required, value: <exceeds max>)
    // Expected status code: 400 (Invalid Order)
  });

  test('Negative test: id field is missing or null', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: null (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a string value for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: string (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a negative integer value for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required, value: <negative>)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a floating-point number for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: float (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a value exceeding the maximum integer value for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required, value: <exceeds max>)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a value below the minimum integer value for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: integer (format: int64, required, value: <below min>)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that sending a null value for petId results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: null (required)
    // Expected status code: 400 (Invalid Order)
  });

  test('Verify that omitting petId from the request results in a validation error', async ({ }) => {
    // Hint: Use a request body as follows:
    //   petId: (required)
    // Expected status code: 400 (Invalid Order)
  });

});