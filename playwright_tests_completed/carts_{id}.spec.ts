import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /carts/{id}', () => {
  test('positive', async ({ }) => {
    const body = {
  "product_id": "01HHJC7RERZ0M3VDGS6X9HM33A",
  "quantity": 1
};
    // TODO: Add request and assertions here
  });

  test('Missing product_id field', async ({ }) => {
    const body = {
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('Empty product_id field', async ({ }) => {
    const body = {
  "product_id": "",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id is not a string', async ({ }) => {
    const body = {
  "product_id": 12345,
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id exceeds maxLength', async ({ }) => {
    const body = {
  "product_id": "01HHJC7RERZ0M3VDGS6X9HM33AAAA",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id is shorter than minLength', async ({ }) => {
    const body = {
  "product_id": "01",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id format is incorrect', async ({ }) => {
    const body = {
  "product_id": "",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id contains special characters', async ({ }) => {
    const body = {
  "product_id": "01HHJC7RERZ0M3VDGS6X9HM33A",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

  test('product_id contains spaces', async ({ }) => {
    const body = {
  "product_id": "01 HHJC7RERZ0M3VDGS6X9HM33A",
  "quantity": 1
};
    // TODO: Add request with invalid product_id
  });

});