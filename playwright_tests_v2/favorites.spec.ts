import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /favorites', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Product ID is null', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID is an empty string', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID is a number', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID is below minimum length', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID does not match expected format', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID is not required but missing', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Product ID contains special characters', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

});
