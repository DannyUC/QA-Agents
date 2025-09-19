import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /reports/average-sales-per-month', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Invalid type: year is a string', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid format: year is in YYYY-MM-DD format', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is a negative number', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is a decimal number', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is a very large number', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Missing required field: year is not provided', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is less than minLength', async ({ }) => {
    // TODO: Add request with invalid year
  });

  test('Invalid value: year is greater than maxLength', async ({ }) => {
    // TODO: Add request with invalid year
  });

});
