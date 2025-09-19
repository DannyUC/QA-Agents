import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/average-sales-per-month', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/average-sales-per-month');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
