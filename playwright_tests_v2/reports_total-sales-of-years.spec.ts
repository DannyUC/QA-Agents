import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /reports/total-sales-of-years', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Negative test: years is a string instead of an integer', async ({ }) => {
    // TODO: Add request with invalid years
  });

  test('Negative test: years is a negative integer', async ({ }) => {
    // TODO: Add request with invalid years
  });

  test('Negative test: years is greater than the maximum allowed value', async ({ }) => {
    // TODO: Add request with invalid years
  });

  test('Negative test: years is less than the minimum allowed value', async ({ }) => {
    // TODO: Add request with invalid years
  });

  test('Negative test: years is not provided in the request', async ({ }) => {
    // TODO: Add request with invalid years
  });

});
