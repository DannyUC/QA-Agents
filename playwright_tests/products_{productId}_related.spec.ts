import { test, expect, request } from '@playwright/test';

test.describe('GET /products/{productId}/related', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/products/{productId}/related');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
