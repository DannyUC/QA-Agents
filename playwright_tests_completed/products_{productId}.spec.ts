import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /products/{productId}', () => {
  test('positive', async ({ }) => {
    const body = {
  "name": "Test Product",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "4",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request and assertions here
  });

  test('Empty name field', async ({ }) => {
    const body = {
  "name": "",
  "description": "Lorem ipsum dolor sit amet",
  "price": 9.99,
  "category_id": "1",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Name field with null value', async ({ }) => {
    const body = {
  "name": null,
  "description": "Lorem ipsum dolor sit amet",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "4",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Name field with integer value', async ({ }) => {
    const body = {
  "name": 12345,
  "description": "Lorem ipsum dolor sit amet",
  "price": 1.99,
  "category_id": "1",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Name field with special characters', async ({ }) => {
    const body = {
  "name": "!@#$%^&*()",
  "description": "Lorem ipsum dolor sit amet",
  "price": 9.99,
  "category_id": "1",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Name field exceeding maxLength', async ({ }) => {
    const body = {
  "name": "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  "description": "Lorem ipsum dolor sit amet",
  "price": 10.99,
  "category_id": "1",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Name field below minLength', async ({ }) => {
    const body = {
  "name": "",
  "description": "Lorem ipsum dolor sit amet",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "4",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid name
  });

  test('Invalid type: category_id is not a string', async ({ }) => {
    const body = {
  "name": "Product ABC",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": 123,
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Exceeds maxLength: category_id is longer than allowed', async ({ }) => {
    const body = {
  "name": "Product ABC",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "1234567890",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Below minLength: category_id is shorter than allowed', async ({ }) => {
    const body = {
  "name": "Sample Product",
  "description": "This is a sample product description",
  "price": 9.99,
  "category_id": "1",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Invalid format: category_id does not match expected format', async ({ }) => {
    const body = {
  "name": "Sample Product",
  "description": "This is a sample product description",
  "price": 9.99,
  "category_id": "invalid_format",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Missing required field: category_id is not provided', async ({ }) => {
    const body = {
  "name": "Product ABC",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Invalid constraint: category_id does not meet specific requirements', async ({ }) => {
    const body = {
  "name": "Sample Product",
  "description": "This is a sample product description",
  "price": 9.99,
  "category_id": "invalid_category_id",
  "brand_id": "1",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid category_id
  });

  test('Missing 'brand_id' field', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Empty 'brand_id' field', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Invalid type for 'brand_id'', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Exceeding maxLength for 'brand_id'', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Below minLength for 'brand_id'', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Invalid format for 'brand_id'', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('Invalid 'brand_id' value', async ({ }) => {
    // TODO: Add request with invalid brand_id
  });

  test('product_image_id is not a string', async ({ }) => {
    const body = {
  "name": "Test Product",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": 123,
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is longer than the maximum length allowed', async ({ }) => {
    const body = {
  "name": "Test Product",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "1234567890",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is shorter than the minimum length allowed', async ({ }) => {
    const body = {
  "name": "Test Product",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "1",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is not in the correct format', async ({ }) => {
    const body = {
  "name": "Test Product",
  "description": "This is a test product",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "invalid_format",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is missing from the request', async ({ }) => {
    const body = {
  "name": "Sample Product",
  "description": "This is a sample product description",
  "price": 9.99,
  "category_id": "2",
  "brand_id": "3",
  "product_image_id": "",
  "is_location_offer": true,
  "is_rental": false
};
    // TODO: Add request with invalid product_image_id
  });

  test('Verify that 'is_location_offer' field cannot be a string', async ({ }) => {
    // TODO: Add request with invalid is_location_offer
  });

  test('Verify that 'is_location_offer' field cannot be an integer other than 0 or 1', async ({ }) => {
    // TODO: Add request with invalid is_location_offer
  });

  test('Verify that 'is_location_offer' field cannot be null', async ({ }) => {
    // TODO: Add request with invalid is_location_offer
  });

  test('Verify that 'is_location_offer' field cannot be missing', async ({ }) => {
    // TODO: Add request with invalid is_location_offer
  });

  test('Verify that 'is_location_offer' field cannot be a boolean other than true or false', async ({ }) => {
    // TODO: Add request with invalid is_location_offer
  });

  test('Verify 'is_rental' field cannot be a string', async ({ }) => {
    // TODO: Add request with invalid is_rental
  });

  test('Verify 'is_rental' field cannot be an integer', async ({ }) => {
    // TODO: Add request with invalid is_rental
  });

  test('Verify 'is_rental' field cannot be null', async ({ }) => {
    // TODO: Add request with invalid is_rental
  });

  test('Verify 'is_rental' field cannot be empty', async ({ }) => {
    // TODO: Add request with invalid is_rental
  });

  test('Verify 'is_rental' field cannot be a different boolean value', async ({ }) => {
    // TODO: Add request with invalid is_rental
  });

});