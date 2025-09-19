import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /brands/{brandId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Empty slug value', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Slug value with special characters', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Slug value with spaces', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Slug value exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Slug value below minLength', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Slug value not in hyphenated format', async ({ }) => {
    // TODO: Add request with invalid slug
  });

  test('Missing required slug field', async ({ }) => {
    // TODO: Add request with invalid slug
  });

});
