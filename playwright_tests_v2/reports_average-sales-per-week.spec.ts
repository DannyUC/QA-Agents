import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /reports/average-sales-per-week', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Invalid type: year is a string', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid format: year is in YYYY-MM-DD format', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is a negative integer', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is a decimal number', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Missing required field: year is not provided', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Exceeds maxLength: year is a 5-digit number', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Below minLength: year is a single digit number', async ({ }) => {
    // TODO: Add request with invalid year
  });

});
