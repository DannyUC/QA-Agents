import { test, expect, request } from '@playwright/test';

test.describe('POST /users/register', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD1234\""
      },
      "phone": "\"testStringValue12345678",
      "dob": "1956-09-16",
      "password": "1AQXwZML*AAn",
      "email": "Valid value: \"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(201);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"1234 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States of America\"",
            "postal_code": "\"Qwerty123"
      },
      "phone": "\"AutomatedTesting123\"",
      "dob": "1995-09-06",
      "password": "NtfG(m8JRQPI",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"Main Avenue\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"qwertyuiopasdfghjklzxcv",
      "dob": "1989-09-04",
      "password": "yA%NuaVhJVR2",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York City\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD12345"
      },
      "phone": "\"AutomatedTesting123\"",
      "dob": "1953-08-06",
      "password": "lSQW5OuPkL)O",
      "email": "Valid value: \"jane@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD12345"
      },
      "phone": "\"abcdefgh123456789012345",
      "dob": "2001-08-13",
      "password": "!Wxi5NIrtXhV",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"123 Main St.\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123456"
      },
      "phone": "\"abcdefghijk1234567890\"",
      "dob": "1965-10-17",
      "password": "7KzMOmBLrYK!",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"Testing Avenue\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States of America\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"AutomatedTest1234567890",
      "dob": "1953-10-30",
      "password": "dcHvcU)WaA5j",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test address=not-an-object -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": "not-an-object",
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "2002-03-25",
      "password": "ve$cCwLZrr8N",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test address=not-an-object -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": "not-an-object",
      "phone": "\"TestString1234567890123",
      "dob": "1973-07-01",
      "password": "cIm8bp&rKWVF",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test address=not-an-object -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": "not-an-object",
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1952-07-25",
      "password": "X(y5sAoRRQDn",
      "email": "\"jane.smith@test.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"123 Test Avenue\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1976-06-20",
      "password": "wyfPRi5sp&xY",
      "email": "\"jane@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Example Blvd\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123456"
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1967-07-26",
      "password": "PI^MC1NFzNdk",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Maple Avenue\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1999-09-06",
      "password": "EK5KsjC#dHil",
      "email": "\"qa_tester@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"test123\""
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "UJ3KsPJ$ZScF",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefghij1234567890\"",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "W5oYL@RVATIq",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "#wlKiT9wbMpv",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefg\""
      },
      "phone": "\"qwertyuiopasdfghjklzxc\"",
      "dob": "2006-08-13",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"jane.smith@test.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefgh1234567890\"",
      "dob": "1951-04-21",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"tester@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"1234 Testing Avenue\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"AutomationTest123456789",
      "dob": "1966-10-09",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=nopass -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Smith\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"123 Main St.\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"abcdefghijklmnopqrstuvw",
      "dob": "1962-12-06",
      "password": "nopass",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=nopass -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"ABCDEFGHIJKLMNO12345678",
      "dob": "1972-01-16",
      "password": "nopass",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=nopass -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefghij1234567890\"",
      "dob": "1987-10-09",
      "password": "nopass",
      "email": "Valid value: \"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"abcdefgh1234567890\"",
      "dob": "1980-06-16",
      "password": "Kfc7upUXgXB@",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD12345"
      },
      "phone": "\"AutomatedTesting123\"",
      "dob": "1972-12-17",
      "password": "EiBqfjkHo6q^",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefg\""
      },
      "phone": "\"AutomatedTesting123\"",
      "dob": "1968-09-27",
      "password": "V(3XrvfGQpWn",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=not-an-email -> 400', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Test Street\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"abcdefghijk1234567890\"",
      "dob": "1993-12-26",
      "password": "OUn2@wrwPDjw",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=not-an-email -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"ABCDEFGH1234567890\"",
      "dob": "1980-10-18",
      "password": "jMBkYo8i^Don",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=not-an-email -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.post('/users/register', { data: {
      "first_name": "Valid value: \"Alice\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"ABCDEFGHIJKLMNO12345678",
      "dob": "2000-03-29",
      "password": "k7CWnqvTYL$Z",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

});
