import { test, expect, request } from '@playwright/test';

test.describe('POST /carts', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts', { data: {} });
    console.log(await response.text());
    expect(response.status()).toBe(201);
  });

});
