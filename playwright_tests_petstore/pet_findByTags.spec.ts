import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('GET /pet/findByTags', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Verify that sending a null value for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending an empty string for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a number for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a boolean value for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string longer than the maxLength for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string shorter than the minLength for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that sending a string with invalid format for 'tags' field returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

  test('Verify that not sending 'tags' field when it is required returns an error', async ({ }) => {
    // TODO: Add request with invalid tags
  });

});
