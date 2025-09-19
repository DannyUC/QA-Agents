import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /brands/{brandId}', () => {
  test('positive', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "new-brand"
};
    // TODO: Add request and assertions here
  });

  test('Empty slug value', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": ""
};
    // TODO: Add request with invalid slug
  });

  test('Slug value with special characters', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "new-brand@#$%"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value with spaces', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "slug value with spaces"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value exceeding maxLength', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "a-very-long-slug-value-that-exceeds-maxlength-limit"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value below minLength', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "ne"
};
    // TODO: Add request with invalid slug
  });

  test('Slug value not in hyphenated format', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "new brand"
};
    // TODO: Add request with invalid slug
  });

  test('Missing required slug field', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": ""
};
    // TODO: Add request with invalid slug
  });

});