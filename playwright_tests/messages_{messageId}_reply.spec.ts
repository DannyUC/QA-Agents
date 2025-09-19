import { test, expect, request } from '@playwright/test';

test.describe('POST /messages/{messageId}/reply', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "\"jane.smit",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test name=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "AAAAAAAAAAAAAAA",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "AAAAAAAAAAAAAAA",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"Bearer To",
      "email": "AAAAAAAAAAAAAAA",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test email=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"Bearer To",
      "email": "AAAAAAAAAAAAAAA",
      "subject": "\"website\"",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test subject=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"Bearer to",
      "email": "\"john@doe.",
      "subject": "AAAAAAAAAAAAAAA",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test subject=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "Valid valu",
      "subject": "AAAAAAAAAAAAAAA",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test subject=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "\"john@doe.",
      "subject": "AAAAAAAAAAAAAAA",
      "message": "\"Something"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test message=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test message=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"John Doe\"",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test message=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/messages/{messageId}/reply', { data: {
      "name": "\"Bearer To",
      "email": "\"john@doe.",
      "subject": "\"website\"",
      "message": "AAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

});
