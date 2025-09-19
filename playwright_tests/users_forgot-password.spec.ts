import { test, expect, request } from '@playwright/test';

test.describe('POST /users/forgot-password', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/forgot-password', { data: {
      "email": "\"customer@"
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/forgot-password', { data: {
      "email": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/forgot-password', { data: {
      "email": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(400);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/forgot-password', { data: {
      "email": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

});
