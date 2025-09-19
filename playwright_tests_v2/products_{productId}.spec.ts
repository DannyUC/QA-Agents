import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /products/{productId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty name field', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field with null value', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field with integer value', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field with special characters', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Name field below minLength', async ({ }) => {
    // TODO: Add request with invalid name
  });

  test('Invalid type: category_id is not a string', async ({ }) => {
    // TODO: Add request with invalid category_id
  });

  test('Exceeds maxLength: category_id is longer than allowed', async ({ }) => {
    // TODO: Add request with invalid category_id
  });

  test('Below minLength: category_id is shorter than allowed', async ({ }) => {
    // TODO: Add request with invalid category_id
  });

  test('Invalid format: category_id does not match expected format', async ({ }) => {
    // TODO: Add request with invalid category_id
  });

  test('Missing required field: category_id is not provided', async ({ }) => {
    // TODO: Add request with invalid category_id
  });

  test('Invalid constraint: category_id does not meet specific requirements', async ({ }) => {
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
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is longer than the maximum length allowed', async ({ }) => {
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is shorter than the minimum length allowed', async ({ }) => {
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is not in the correct format', async ({ }) => {
    // TODO: Add request with invalid product_image_id
  });

  test('product_image_id is missing from the request', async ({ }) => {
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
