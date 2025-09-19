import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /users/logout', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

});
