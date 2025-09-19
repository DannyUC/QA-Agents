import { test, expect, request } from '@playwright/test';

test.describe('POST /payment/check', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/payment/check', { data: {
      "payment_method": "\"credit-ca",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
