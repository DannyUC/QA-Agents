import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /carts/{id}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing product_id field', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('Empty product_id field', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id is not a string', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id exceeds maxLength', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id is shorter than minLength', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id format is incorrect', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id contains special characters', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

  test('product_id contains spaces', async ({ }) => {
    // TODO: Add request with invalid product_id
  });

});
