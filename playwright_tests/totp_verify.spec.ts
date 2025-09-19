import { test, expect, request } from '@playwright/test';

test.describe('POST /totp/verify', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/totp/verify', { data: {
      "access_token": "\"eyJhbGciO",
      "totp": "\"654321\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test access_token=AAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/totp/verify', { data: {
      "access_token": "AAAAAAAAAAAAAAA",
      "totp": "\"654321\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(400);
  });

  test('negative test totp=AAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/totp/verify', { data: {
      "access_token": "\"e3f4d5a2-",
      "totp": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(400);
  });

});
