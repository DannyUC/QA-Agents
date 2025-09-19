import { test, expect, request } from '@playwright/test';

test.describe('GET /users/logout', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/users/logout');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
