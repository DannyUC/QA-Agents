import { test, expect, request } from '@playwright/test';

test.describe('POST /users/change-password', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/change-password', { data: {
      "current_password": "\"welcome01",
      "new_password": "\"welcome02",
      "new_password_confirmation": "\"welcome02"
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test current_password=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/change-password', { data: {
      "current_password": "AAAAAAAAAAAAAAA",
      "new_password": "\"welcome02",
      "new_password_confirmation": "\"welcome02"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test new_password=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/change-password', { data: {
      "current_password": "\"welcome01",
      "new_password": "AAAAAAAAAAAAAAA",
      "new_password_confirmation": "\"welcome02"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test new_password_confirmation=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/change-password', { data: {
      "current_password": "\"welcome01",
      "new_password": "\"welcome02",
      "new_password_confirmation": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

});
