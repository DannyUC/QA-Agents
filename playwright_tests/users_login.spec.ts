import { test, expect, request } from '@playwright/test';

test.describe('POST /users/login', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/login', { data: {
      "email": "\"customer@",
      "password": "\"welcome01"
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
