import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /store/inventory', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   No request body required
    // Expected status code: 200
  });

});