import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /categories/tree/{categoryId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Verify that categoryId is not provided in the request', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId is provided as an empty string', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId is provided as a number instead of a string', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId exceeds the maximum length allowed', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId is below the minimum length allowed', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId does not match the specified format', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

  test('Verify that categoryId is not a required field', async ({ }) => {
    // TODO: Add request with invalid categoryId
  });

});
