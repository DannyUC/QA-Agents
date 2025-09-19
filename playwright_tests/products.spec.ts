import { test, expect, request } from '@playwright/test';

test.describe('POST /products', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example\"",
      "description": "\"example\"",
      "price": 87.82,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"example s",
      "price": 87.99,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"automatio",
      "price": 59.95,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "description": "\"test123\"",
      "price": 60.41,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"Automated",
      "description": "AAAAAAAAAAAAAAA",
      "price": 73.22,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test description=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"Automated",
      "description": "AAAAAAAAAAAAAAA",
      "price": 38.87,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test description=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "AAAAAAAAAAAAAAA",
      "price": 23.79,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"test123\"",
      "description": "\"example s",
      "price": -1.0,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test price=-1.0 -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "\"hello\"",
      "price": -1.0,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test price=-1.0 -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"Hello\"",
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"test123\"",
      "description": "\"example s",
      "price": 2.14,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "\"test123\"",
      "price": 32.67,
      "category_id": "AAAAAAAAAAAAAAA",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test category_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"Hello\"",
      "description": "\"Hello, Wo",
      "price": 66.69,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"hello\"",
      "description": "\"hello\"",
      "price": 45.75,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "\"exampleSt",
      "price": 11.49,
      "category_id": "\"1\"",
      "brand_id": "AAAAAAAAAAAAAAA",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test brand_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "\"hello\"",
      "price": 54.27,
      "category_id": "\"1\"",
      "brand_id": "AAAAAAAAAAAAAAA",
      "product_image_id": "\"1\"",
      "is_location_offer": true,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test product_image_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"hello\"",
      "description": "\"Test123\"",
      "price": 86.44,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"exampleSt",
      "description": "\"test\"",
      "price": 5.3,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "AAAAAAAAAAAAAAA",
      "is_location_offer": false,
      "is_rental": true
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test product_image_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"test123\"",
      "description": "\"example s",
      "price": 48.21,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "AAAAAAAAAAAAAAA",
      "is_location_offer": false,
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test is_location_offer=not-an-object -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"TestValue",
      "description": "\"example s",
      "price": 95.37,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example\"",
      "description": "\"automatio",
      "price": 37.94,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": "not-an-object",
      "is_rental": false
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test is_location_offer=not-an-object -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"test123\"",
      "description": "\"example\"",
      "price": 51.58,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"example s",
      "description": "\"automated",
      "price": 14.48,
      "category_id": "\"1\"",
      "brand_id": "\"1\"",
      "product_image_id": "\"1\"",
      "is_location_offer": false,
      "is_rental": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test is_rental=not-an-object -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/products', { data: {
      "name": "\"Automatio",
      "description": "\"test123\"",
      "price": 83.15,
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
    const response = await apiRequest.post('/products', { data: {
      "name": "\"test123\"",
      "description": "\"test123\"",
      "price": 41.83,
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
