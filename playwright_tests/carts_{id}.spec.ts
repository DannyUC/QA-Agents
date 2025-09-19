import { test, expect, request } from '@playwright/test';

test.describe('POST /carts/{id}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": 79
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 19
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 98
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test product_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "AAAAAAAAAAAAAAA",
      "quantity": 87
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test quantity=-1 -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test quantity=-1 -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test quantity=-1 -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/carts/{id}', { data: {
      "product_id": "\"01HHJC7RE",
      "quantity": -1
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
