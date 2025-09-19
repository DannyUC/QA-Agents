import { test, expect, request } from '@playwright/test';

test.describe('GET /images', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/images');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
