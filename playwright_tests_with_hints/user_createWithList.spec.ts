import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /user/createWithList', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   - items: array (format: [ { id: integer (format: int64, required), username: string (required), firstName: string (optional), lastName: string (optional), email: string (required), password: string (required), phone: string (optional), userStatus: integer (format: int32, optional) } ], required)
    // Expected status code: 200
  });

});