import { test, expect, request } from '@playwright/test';

test.describe('POST /invoices', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"Automated",
      "billing_city": "\"hello\"",
      "billing_state": "\"Automated",
      "billing_country": "\"automatio",
      "billing_postal_code": "\"Test123\"",
      "payment_method": "\"credit-ca",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test billing_street=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "AAAAAAAAAAAAAAA",
      "billing_city": "\"Test123\"",
      "billing_state": "\"automatio",
      "billing_country": "\"example s",
      "billing_postal_code": "\"automatio",
      "payment_method": "\"cash-on-d",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test billing_street=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "AAAAAAAAAAAAAAA",
      "billing_city": "\"test123\"",
      "billing_state": "\"Hello, Wo",
      "billing_country": "\"test123\"",
      "billing_postal_code": "\"Automated",
      "payment_method": "\"cash-on-d",
      "cart_id": "\"example\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test billing_street=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "AAAAAAAAAAAAAAA",
      "billing_city": "\"Test123\"",
      "billing_state": "\"hello\"",
      "billing_country": "\"test123\"",
      "billing_postal_code": "\"example\"",
      "payment_method": "\"bank-tran",
      "cart_id": "\"automatio",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test billing_street=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "AAAAAAAAAAAAAAA",
      "billing_city": "\"test123\"",
      "billing_state": "\"Automated",
      "billing_country": "\"example s",
      "billing_postal_code": "\"sampleStr",
      "payment_method": "\"credit-ca",
      "cart_id": "\"test123\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test billing_city=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"hello\"",
      "billing_city": "AAAAAAAAAAAAAAA",
      "billing_state": "\"Hello\"",
      "billing_country": "\"example s",
      "billing_postal_code": "\"automated",
      "payment_method": "\"credit-ca",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test billing_city=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"test123\"",
      "billing_city": "AAAAAAAAAAAAAAA",
      "billing_state": "\"Test123\"",
      "billing_country": "\"Automated",
      "billing_postal_code": "\"hello\"",
      "payment_method": "\"credit-ca",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test billing_city=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"hello\"",
      "billing_city": "AAAAAAAAAAAAAAA",
      "billing_state": "\"automatio",
      "billing_country": "\"automatio",
      "billing_postal_code": "\"Automated",
      "payment_method": "\"credit-ca",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test billing_city=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example\"",
      "billing_city": "AAAAAAAAAAAAAAA",
      "billing_state": "\"example\"",
      "billing_country": "\"Automated",
      "billing_postal_code": "\"example\"",
      "payment_method": "\"credit-ca",
      "cart_id": "\"Test123\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test billing_state=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automatio",
      "billing_city": "\"example s",
      "billing_state": "AAAAAAAAAAAAAAA",
      "billing_country": "\"automatio",
      "billing_postal_code": "\"Automated",
      "payment_method": "\"credit-ca",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test billing_state=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"hello\"",
      "billing_city": "\"example\"",
      "billing_state": "AAAAAAAAAAAAAAA",
      "billing_country": "\"example\"",
      "billing_postal_code": "\"exampleSt",
      "payment_method": "\"credit-ca",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test billing_state=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"example s",
      "billing_state": "AAAAAAAAAAAAAAA",
      "billing_country": "\"example\"",
      "billing_postal_code": "\"example s",
      "payment_method": "\"credit-ca",
      "cart_id": "\"Automatio",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test billing_state=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"hello\"",
      "billing_state": "AAAAAAAAAAAAAAA",
      "billing_country": "\"Automated",
      "billing_postal_code": "\"automated",
      "payment_method": "\"credit-ca",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test billing_country=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automatio",
      "billing_city": "\"automatio",
      "billing_state": "\"exampleSt",
      "billing_country": "AAAAAAAAAAAAAAA",
      "billing_postal_code": "\"automatio",
      "payment_method": "\"credit-ca",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test billing_country=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"example\"",
      "billing_state": "\"Test123\"",
      "billing_country": "AAAAAAAAAAAAAAA",
      "billing_postal_code": "\"exampleSt",
      "payment_method": "\"buy-now-p",
      "cart_id": "\"Test123\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test billing_country=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automatio",
      "billing_city": "\"example s",
      "billing_state": "\"exampleSt",
      "billing_country": "AAAAAAAAAAAAAAA",
      "billing_postal_code": "\"Hello\"",
      "payment_method": "\"credit-ca",
      "cart_id": "\"Hello, Wo",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test billing_country=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"test123\"",
      "billing_city": "\"exampleSt",
      "billing_state": "\"hello\"",
      "billing_country": "AAAAAAAAAAAAAAA",
      "billing_postal_code": "\"example s",
      "payment_method": "\"bank-tran",
      "cart_id": "\"automatio",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test billing_postal_code=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"exampleSt",
      "billing_state": "\"hello\"",
      "billing_country": "\"example s",
      "billing_postal_code": "AAAAAAAAAAAAAAA",
      "payment_method": "\"credit-ca",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test billing_postal_code=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"test\"",
      "billing_city": "\"exampleSt",
      "billing_state": "\"Automated",
      "billing_country": "\"Hello\"",
      "billing_postal_code": "AAAAAAAAAAAAAAA",
      "payment_method": "\"credit-ca",
      "cart_id": "\"Hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test billing_postal_code=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"example s",
      "billing_state": "\"automatio",
      "billing_country": "\"automatio",
      "billing_postal_code": "AAAAAAAAAAAAAAA",
      "payment_method": "\"gift-card",
      "cart_id": "\"hello\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test billing_postal_code=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"Hello\"",
      "billing_city": "\"example s",
      "billing_state": "\"example s",
      "billing_country": "\"exampleVa",
      "billing_postal_code": "AAAAAAAAAAAAAAA",
      "payment_method": "\"credit-ca",
      "cart_id": "\"Automated",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test payment_method=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"hello\"",
      "billing_city": "\"automatio",
      "billing_state": "\"automatio",
      "billing_country": "\"example_s",
      "billing_postal_code": "\"test123\"",
      "payment_method": "AAAAAAAAAAAAAAA",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test payment_method=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"Automated",
      "billing_city": "\"automatio",
      "billing_state": "\"example s",
      "billing_country": "\"hello\"",
      "billing_postal_code": "\"automatio",
      "payment_method": "AAAAAAAAAAAAAAA",
      "cart_id": "\"example s",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test payment_method=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automated",
      "billing_city": "\"hello\"",
      "billing_state": "\"example s",
      "billing_country": "\"hello\"",
      "billing_postal_code": "\"testStrin",
      "payment_method": "AAAAAAAAAAAAAAA",
      "cart_id": "\"automatio",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test payment_method=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automatio",
      "billing_city": "\"exampleSt",
      "billing_state": "\"example s",
      "billing_country": "\"hello\"",
      "billing_postal_code": "\"Hello Wor",
      "payment_method": "AAAAAAAAAAAAAAA",
      "cart_id": "\"Test123\"",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test cart_id=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automatio",
      "billing_city": "\"example s",
      "billing_state": "\"hello\"",
      "billing_country": "\"automatio",
      "billing_postal_code": "\"example s",
      "payment_method": "\"cash-on-d",
      "cart_id": "AAAAAAAAAAAAAAA",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test cart_id=AAAAAAAAAAAAAAA -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"example s",
      "billing_state": "\"example s",
      "billing_country": "\"example s",
      "billing_postal_code": "\"Test123\"",
      "payment_method": "\"gift-card",
      "cart_id": "AAAAAAAAAAAAAAA",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test cart_id=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"Hello, Wo",
      "billing_city": "\"Automatio",
      "billing_state": "\"Hello, Wo",
      "billing_country": "\"Test123\"",
      "billing_postal_code": "\"hello\"",
      "payment_method": "\"credit-ca",
      "cart_id": "AAAAAAAAAAAAAAA",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test cart_id=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"exampleSt",
      "billing_city": "\"automatio",
      "billing_state": "\"automatio",
      "billing_country": "\"example\"",
      "billing_postal_code": "\"Automated",
      "payment_method": "\"credit-ca",
      "cart_id": "AAAAAAAAAAAAAAA",
      "payment_details": {}
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test payment_details=not-an-object -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"Test123\"",
      "billing_city": "\"Automatio",
      "billing_state": "\"hello\"",
      "billing_country": "\"Hello\"",
      "billing_postal_code": "\"hello\"",
      "payment_method": "\"credit-ca",
      "cart_id": "\"AUTOMATED",
      "payment_details": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test payment_details=not-an-object -> 404', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"example s",
      "billing_city": "\"Test123\"",
      "billing_state": "\"example s",
      "billing_country": "\"Hello wor",
      "billing_postal_code": "\"Hello\"",
      "payment_method": "\"gift-card",
      "cart_id": "\"test123\"",
      "payment_details": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(404);
  });

  test('negative test payment_details=not-an-object -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"automated",
      "billing_city": "\"automatio",
      "billing_state": "\"example s",
      "billing_country": "\"Test123\"",
      "billing_postal_code": "\"automated",
      "payment_method": "\"bank-tran",
      "cart_id": "\"example_s",
      "payment_details": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test payment_details=not-an-object -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/invoices', { data: {
      "billing_street": "\"test123\"",
      "billing_city": "\"example s",
      "billing_state": "\"example s",
      "billing_country": "\"example s",
      "billing_postal_code": "\"automatio",
      "payment_method": "\"credit-ca",
      "cart_id": "\"example s",
      "payment_details": "not-an-object"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
