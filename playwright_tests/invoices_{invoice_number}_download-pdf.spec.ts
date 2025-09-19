import { test, expect, request } from '@playwright/test';

test.describe('GET /invoices/{invoice_number}/download-pdf', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.get('/invoices/{invoice_number}/download-pdf');
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

});
