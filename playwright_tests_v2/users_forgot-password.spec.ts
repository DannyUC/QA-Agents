import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /users/forgot-password', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

});
