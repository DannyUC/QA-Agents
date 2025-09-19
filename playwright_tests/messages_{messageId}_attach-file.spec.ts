import { test, expect, request } from '@playwright/test';

test.describe('POST /messages/{messageId}/attach-file', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/attach-file', { data: {} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
