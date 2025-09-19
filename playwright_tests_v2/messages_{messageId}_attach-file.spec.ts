import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /messages/{messageId}/attach-file', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Test missing 'messageId' field', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with null value', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with integer value', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with maxLength exceeded', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with minLength not met', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with invalid format', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with special characters', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

  test('Test 'messageId' field with leading/trailing spaces', async ({ }) => {
    // TODO: Add request with invalid messageId
  });

});
