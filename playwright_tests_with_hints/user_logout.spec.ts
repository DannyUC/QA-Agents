import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /user/logout', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   (no request body required for this endpoint)
    // Expected status code: 200
  });

});