import { test, expect, request } from '@playwright/test';

test.describe('PUT /invoices/{invoiceId}/status', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "\"ON_HOLD\"",
      "status_message": "\"Success\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA",
      "status_message": "\"Success\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA",
      "status_message": "\"Success\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA",
      "status_message": "\"A message\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test status=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "AAAAAAAAAAAAAAA",
      "status_message": "\"Success\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test status_message=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "\"AWAITING_",
      "status_message": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test status_message=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "\"AWAITING_",
      "status_message": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test status_message=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "\"AWAITING_",
      "status_message": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test status_message=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/invoices/{invoiceId}/status', { data: {
      "status": "\"AWAITING_",
      "status_message": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
