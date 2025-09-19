import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/customers-by-country', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/customers-by-country');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
