import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /invoices/{invoice_number}/download-pdf-status', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing invoice number field', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

  test('Empty invoice number field', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

  test('Invoice number with invalid characters', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

  test('Invoice number exceeding maximum length', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

  test('Invoice number below minimum length', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

  test('Invoice number not in correct format', async ({ }) => {
    // TODO: Add request with invalid invoice_number
  });

});
