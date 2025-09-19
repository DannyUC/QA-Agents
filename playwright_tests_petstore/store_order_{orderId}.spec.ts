import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('DELETE /store/order/{orderId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

});
