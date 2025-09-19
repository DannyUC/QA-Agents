import { test, expect, request } from '@playwright/test';

test.describe('PUT /carts/{cartId}/product/quantity', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": 51
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 58
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 92
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 23
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test quantity=-1 -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test quantity=-1 -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test quantity=-1 -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.put('/carts/{cartId}/product/quantity', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
