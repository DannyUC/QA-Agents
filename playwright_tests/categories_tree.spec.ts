import { test, expect, request } from '@playwright/test';

test.describe('GET /categories/tree', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/categories/tree');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
