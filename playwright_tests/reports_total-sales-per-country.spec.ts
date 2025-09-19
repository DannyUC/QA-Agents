import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/total-sales-per-country', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/total-sales-per-country');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
