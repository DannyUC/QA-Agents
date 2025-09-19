import { test, expect, request } from '@playwright/test';

test.describe('PATCH /users/{userId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "Value: \"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"ABCDEFGHIJKLMNO\"",
      "dob": "1990-06-11",
      "password": "Z1AdJgomt)iH",
      "email": "\"alice.smith@test.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(200);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE\""
      },
      "phone": "\"abcdefgh123456789012345",
      "dob": "1959-04-15",
      "password": "@cBQLGMkfk6a",
      "email": "\"alice.smith@test.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1990-07-21",
      "password": "dMM)zWhhhO8j",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"AutomatedAPItesting123\"",
      "dob": "2006-09-21",
      "password": "ldxu^frV0UPj",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test first_name=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1971-02-19",
      "password": "Mm1YykFYfA$Z",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"abcdefghij1234567890\"",
      "dob": "1952-03-03",
      "password": "vS(HRr3IOxWs",
      "email": "\"alice@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1967-06-25",
      "password": "XTwaX^3aLEsH",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "Valid value: \"Alice\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"1234 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"QWERTYUIOPASDFGHJKLZX\"",
      "dob": "1965-11-24",
      "password": "GuvC^UKfunK0",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test last_name=AAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "AAAAAAAAAAAAAAAAAAAAAAAAA",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"automationTest123456789",
      "dob": "1979-12-05",
      "password": "iHWfPwP(Bb5M",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test address=not-an-object -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": "not-an-object",
      "phone": "\"AutomatedTesting123\"",
      "dob": "1995-01-06",
      "password": "g7iDVNB%tPKC",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test address=not-an-object -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": "not-an-object",
      "phone": "\"AutomatedTesting123\"",
      "dob": "1969-03-29",
      "password": "YPn3WqeU*mCG",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test address=not-an-object -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": "not-an-object",
      "phone": "\"ABCDEFGHIJKLMNO12345678",
      "dob": "2005-01-13",
      "password": "g2F&zXmVpHAd",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test address=not-an-object -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Smith\"",
      "address": "not-an-object",
      "phone": "\"TestingString123456789\"",
      "dob": "1987-07-09",
      "password": "qlSwC4wdH#Qk",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"New York City\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1972-07-16",
      "password": "V^Iaom5rXjqr",
      "email": "\"jane.smith@test.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"Apartment 3A\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD1234\""
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1953-06-04",
      "password": "oNz$rhirLW7L",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD12345"
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "1980-10-30",
      "password": "tWbVITNeF7m#",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test phone=AAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
      "dob": "2005-01-28",
      "password": "NEU8(daIxdxM",
      "email": "\"jane.doe@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"abcdefgh123456789012345",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "7hMvVDYkDE$D",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"AutomatedTesting123\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"1234 Testing Avenue\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "*avOgaLCqI1y",
      "email": "\"test@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Smith\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"testString1234567890\"",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "3HlMOMqq)tPC",
      "email": "Valid value: \"jane@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test dob=AAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"JohnDoe\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"abcdefghijk1234567890\"",
      "dob": "AAAAAAAAAAAAAAA",
      "password": "g!jkjjrE9PRX",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "Value: \"ABCDEFGHIJKLMNOP",
      "dob": "2005-12-05",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"testuser@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"abcdefghij-1234567890\"",
      "dob": "1994-09-17",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABC123\""
      },
      "phone": "\"QWERTYUIOPASDFGHJKLZX\"",
      "dob": "2006-02-25",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"alice@smith.example\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=AAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"abcdefghijklmno\"",
      "dob": "2001-09-14",
      "password": "AAAAAAAAAAAAAAA",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test password=nopass -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD1234\""
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1999-07-04",
      "password": "nopass",
      "email": "\"alice@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test password=nopass -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States of America\"",
            "postal_code": "\"Test1234\""
      },
      "phone": "\"ABCDEFGHIJKLMNO12345678",
      "dob": "1955-01-22",
      "password": "nopass",
      "email": "\"jane.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test password=nopass -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Smith\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"New York City\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"TestString1234567890\"",
      "dob": "1961-06-27",
      "password": "nopass",
      "email": "\"jane@smith.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test password=nopass -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"New York\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD12345"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1967-07-06",
      "password": "nopass",
      "email": "\"alice.smith@example.com\""
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"1234 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDEFG\""
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "2007-05-03",
      "password": "5TDNYlKyr%Is",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John Smith\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE\""
      },
      "phone": "\"AutomatedTesting123\"",
      "dob": "1999-03-24",
      "password": "ICrPR!Q2ldFY",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"QA_Test_String_123\"",
      "dob": "1999-06-25",
      "password": "UbVI7lKmgB*M",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Marry\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefghij1234567890\"",
      "dob": "1951-06-01",
      "password": "SETzqPs(lHf4",
      "email": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA"
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

  test('negative test email=not-an-email -> 401', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"QWERTYUIOPASDFGHJKLZX\"",
      "dob": "1971-04-14",
      "password": "qCd!az8CXloW",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(401);
  });

  test('negative test email=not-an-email -> 405', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"Doe\"",
      "address": {
            "street": "\"123 Main St.\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"abcdefghi"
      },
      "phone": "\"abcdefgh1234567890ijklm",
      "dob": "1979-03-30",
      "password": "m%vF8IZXaQFE",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(405);
  });

  test('negative test email=not-an-email -> 422', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main Street\"",
            "city": "\"New York City\"",
            "state": "\"New York City\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCD123\""
      },
      "phone": "\"QA_Test_123456789012345",
      "dob": "1961-09-27",
      "password": "Ih3mc!tAzMjs",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(422);
  });

  test('negative test email=not-an-email -> 403', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.patch('/users/{userId}', { data: {
      "first_name": "\"Jane Doe\"",
      "last_name": "\"John\"",
      "address": {
            "street": "\"123 Main St\"",
            "city": "\"Los Angeles\"",
            "state": "\"California\"",
            "country": "\"United States\"",
            "postal_code": "\"ABCDE1234"
      },
      "phone": "\"qwertyuiopasdfghjklzxcv",
      "dob": "1957-04-20",
      "password": "ifPQMKXeq$5S",
      "email": "not-an-email"
} });
    console.log(await response.text());
    expect(response.status()).toBe(403);
  });

});
