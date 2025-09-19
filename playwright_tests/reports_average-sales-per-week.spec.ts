import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/average-sales-per-week', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/average-sales-per-week');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
