import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /store/inventory', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

});
