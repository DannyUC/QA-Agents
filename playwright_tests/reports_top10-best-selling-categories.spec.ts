import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/top10-best-selling-categories', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/top10-best-selling-categories');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
