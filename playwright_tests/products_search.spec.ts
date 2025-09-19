import { test, expect, request } from '@playwright/test';

test.describe('GET /products/search', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/products/search');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
