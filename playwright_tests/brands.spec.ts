import { test, expect, request } from '@playwright/test';

test.describe('POST /brands', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "\"new brand",
      "slug": "Valid valu"
} });
    console.log(await response.text());
    expect(response.status()).toBe(201);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "slug": "Valid valu"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "slug": "Valid valu"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "slug": "Valid valu"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test slug=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "\"new brand",
      "slug": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test slug=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "\"new brand",
      "slug": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test slug=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/brands', { data: {
      "name": "\"new brand",
      "slug": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
