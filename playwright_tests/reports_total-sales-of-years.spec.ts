import { test, expect, request } from '@playwright/test';

test.describe('GET /reports/total-sales-of-years', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/reports/total-sales-of-years');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
