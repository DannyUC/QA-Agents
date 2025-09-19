import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /categories/{categoryId}', () => {
  test('positive', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "new-category"
};
    // TODO: Add request and assertions here
  });

  test('Empty slug value', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": ""
};
    // TODO: Add request with invalid slug
  });

  test('Slug value with special characters', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "new-category"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value with spaces', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "slug value with spaces"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value exceeding maxLength', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "a-very-long-slug-value-that-exceeds-maxlength-limit"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value below minLength', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "nc"
};
    // TODO: Add request with invalid slug
  });

  test('Missing required slug field', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": ""
};
    // TODO: Add request with invalid slug
  });

  test('Invalid format of slug value', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": 12345
};
    // TODO: Add request with invalid slug
  });

});