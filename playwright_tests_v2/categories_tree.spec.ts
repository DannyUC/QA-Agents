import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /categories/tree', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty string value', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Null value', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Integer value', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Boolean value', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Special characters in value', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Below minimum length', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Invalid format', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Not required field', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

  test('Invalid category slug', async ({ }) => {
    // TODO: Add request with invalid by_category_slug
  });

});
