import { test, expect, request } from '@playwright/test';

test.describe('GET /categories/tree/{categoryId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/categories/tree/{categoryId}');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
