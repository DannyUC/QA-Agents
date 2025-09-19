import { test, expect, request } from '@playwright/test';

test.describe('PUT /messages/{messageId}/status', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/messages/{messageId}/status', { data: {
      "status": "\"RESOLVED\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/messages/{messageId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/messages/{messageId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/messages/{messageId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

});
