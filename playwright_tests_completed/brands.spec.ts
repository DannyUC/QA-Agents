import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /brands', () => {
  test('positive', async ({ }) => {
    const body = {
  "name": "new brand",
  "slug": "new-brand"
};
    // TODO: Add request and assertions here
  });

  test('Empty name field', async ({ }) => {
    const body = {
  "name": "",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field with special characters', async ({ }) => {
    const body = {
  "name": "Special!@#$%^&*()_+{}:\"<>?/.,;[]=-`~ characters",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field exceeding maxLength', async ({ }) => {
    const body = {
  "name": "This is a very long brand name that exceeds the maxLength limit",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field below minLength', async ({ }) => {
    const body = {
  "name": "n",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field not a string type', async ({ }) => {
    const body = {
  "name": 12345,
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field not meeting format requirements', async ({ }) => {
    const body = {
  "name": "123456",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

  test('Name field missing in request', async ({ }) => {
    const body = {
  "name": "",
  "slug": "new-brand"
};
    // TODO: Add request with invalid name
  });

});