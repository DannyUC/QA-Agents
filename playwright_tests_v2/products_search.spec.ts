import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /products/search', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty string value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Null value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Integer value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Boolean value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Array value for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Exceeding maxLength for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Below minLength for field 'q'', async ({ }) => {
    // TODO: Add request with invalid q
  });

  test('Test: page is a string', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: page is a float', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: page is a negative integer', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: page is a very large integer', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: page is missing', async ({ }) => {
    // TODO: Add request with invalid page
  });

  test('Test: page is null', async ({ }) => {
    // TODO: Add request with invalid page
  });

});
