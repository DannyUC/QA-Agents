import { test, expect, request } from '@playwright/test';

test.describe('GET /messages/{messageId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/messages/{messageId}');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
