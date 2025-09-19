import { test, expect, request } from '@playwright/test';

test.describe('GET /invoices/search', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/invoices/search');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
