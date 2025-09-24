import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /store/order/{orderId}', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   orderId: integer (format: int64, required)
    // Expected status code: 200
  });

  test('negative - missing orderId', async ({ }) => {
    // Hint: Use a request body as follows:
    //   orderId: integer (format: int64, required)
    // Expected status code: 400
    // Missing fields: orderId
  });

  test('negative - invalid orderId', async ({ }) => {
    // Hint: Use a request body as follows:
    //   orderId: integer (format: int64, required)
    // Expected status code: 404
    // Invalid fields: orderId
  });
});