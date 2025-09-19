import { test, expect, request } from '@playwright/test';

test.describe('POST /totp/setup', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/totp/setup', { data: {} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
