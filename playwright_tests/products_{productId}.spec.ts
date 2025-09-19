import { test, expect, request } from '@playwright/test';

test.describe('PATCH /products/{productId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"exampleSt",
      "description": "\"Test123\"",
      "price": 44.27,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"hello\"",
      "price": 54.88,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"test123\"",
      "price": 90.37,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"A valid s",
      "price": 84.75,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test description=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"test123\"",
      "description": "AAAAAAAAAAAAAAA",
      "price": 73.56,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test description=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"hello\"",
      "description": "AAAAAAAAAAAAAAA",
      "price": 63.78,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test description=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"exampleSt",
      "description": "AAAAAAAAAAAAAAA",
      "price": 28.7,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test price=-1.0 -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"exampleSt",
      "description": "\"Automated",
      "price": -1.0,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test price=-1.0 -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"Test123\"",
      "description": "\"test123\"",
      "price": -1.0,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test price=-1.0 -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"exampleSt",
      "description": "\"example s",
      "price": -1.0,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test category_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"test123\"",
      "description": "\"Automated",
      "price": 97.19,
      "category_id": "AAAAAAAAAAAAAAA",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test category_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"TestStrin",
      "description": "\"exampleSt",
      "price": 65.1,
      "category_id": "AAAAAAAAAAAAAAA",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test category_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"automatio",
      "description": "\"example s",
      "price": 28.04,
      "category_id": "AAAAAAAAAAAAAAA",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test brand_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"Hello\"",
      "description": "\"hello\"",
      "price": 67.45,
      "category_id": "\"1\"",
      "brand_id": "AAAAAAAAAAAAAAA",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test brand_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"Automatio",
      "description": "\"Automated",
      "price": 84.09,
      "category_id": "\"1\"",
      "brand_id": "AAAAAAAAAAAAAAA",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test brand_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"example v",
      "description": "\"example s",
      "price": 51.5,
      "category_id": "\"1\"",
      "brand_id": "AAAAAAAAAAAAAAA",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test product_image_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"test123\"",
      "description": "\"example s",
      "price": 28.26,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "AAAAAAAAAAAAAAA",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test product_image_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"Automated",
      "description": "\"exampleSt",
      "price": 81.5,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "AAAAAAAAAAAAAAA",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test product_image_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"Hello\"",
      "description": "\"example s",
      "price": 18.9,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "AAAAAAAAAAAAAAA",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test is_location_offer=not-an-object -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"hello\"",
      "description": "\"automatio",
      "price": 30.28,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": "not-an-object",
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test is_location_offer=not-an-object -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"test123\"",
      "description": "\"automatio",
      "price": 54.79,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": "not-an-object",
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test is_location_offer=not-an-object -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"exampleSt",
      "description": "\"example_s",
      "price": 46.12,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": "not-an-object",
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test is_rental=not-an-object -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"example s",
      "description": "\"example s",
      "price": 9.89,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test is_rental=not-an-object -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"example\"",
      "description": "\"Hello\"",
      "price": 85.19,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test is_rental=not-an-object -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/products/{productId}', { data: {
      "name": "\"hello\"",
      "description": "\"example\"",
      "price": 92.77,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
