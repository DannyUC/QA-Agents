import { test, expect, request } from '@playwright/test';

let apiRequest
let email
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.beforeEach(async () => {
    let randomNumber = Math.floor(Math.random() * 10000);
    email = "john" + randomNumber + "@doe.example";
});

test.describe('POST /users/register', () => {
  test('positive', async ({ }) => {


    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1990-01-01",
      "password": "SuperSecure@123",
      "email": email
    };
    // TODO: Add request and assertions here

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);

    const responseBody = await response.json();
    console.log(responseBody);

  });

  test('Test empty value for "first_name"', async ({ }) => {
    const body = {
      "first_name": "",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid first_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test null value for "first_name"', async ({ }) => {
    const body = {
      "first_name": null,
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid first_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test integer value for "first_name"', async ({ }) => {
    const body = {
      "first_name": 12345,
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid first_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test string value exceeding maximum length for "first_name"', async ({ }) => {
    const body = {
      "first_name": "Johnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn",
      // TODO: Add request with invalid first_name
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email

    };

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test.fail('Test string value with special characters for "first_name"', async ({ }) => {
    const body = {
      "first_name": "John!@#$%",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid first_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test case: last_name is not a string', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": 12345,
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid last_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test case: last_name exceeds maximum length', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "LoremIpsumDolorSitAmetConsecteturAdipiscingElit",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid last_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test case: last_name is an empty string', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid last_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test case: last_name is null', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": null,
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid last_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Test case: last_name is missing', async ({ }) => {
    const body = {
      "first_name": "John",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid last_name

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Missing "street" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Missing "city" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Missing "state" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Missing "country" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",

      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Missing "postal_code" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Empty "street" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Empty "city" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Empty "state" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Empty "country" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Empty "postal_code" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": ""
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Exceeding maxLength for "street" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1990-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Exceeding maxLength for "city" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "ThisCityNameIsExceedingMaxLengthLimitSoItShouldFailValidation",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Exceeding maxLength for "state" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "This is a very long state name that exceeds the maxLength limit",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Exceeding maxLength for "country" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "ThisCountryNameIsExceedingTheMaxLengthLimit",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Exceeding maxLength for "postal_code" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",

      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AAAAAAAA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid type for "street" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": 12345,
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid type for "city" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": 12345, // Invalid type for "city" field
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid type for "state" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": 123, // Invalid type for "state" field
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid type for "country" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": 123, // Invalid type for "country" field
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid type for "postal_code" field', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": 1234
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid address

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Phone number exceeds maximum length', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "098765432109876543210987",  // Phone number exceeds maximum length
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid phone

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Phone number is not a string', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": 1234567890,
      "dob": "1990-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid phone

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Phone number is empty', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid phone

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Phone number contains special characters', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "098765@4321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid phone

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Phone number is less than minimum length', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "1",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid phone
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is not provided', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is not a string', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": 12345,
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is not in date format', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "01-01-1970",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is not a valid date', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "invalidDate",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is before 18 years ago', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "2020-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('dob is after 75 years ago', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1930-01-01",
      "password": "SuperSecure@123",
      "email":email
    };
    // TODO: Add request with invalid dob

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Invalid email format', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": "invalidemailformat"
    };
    // TODO: Add request with invalid email
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Email exceeding maximum length', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": "a".repeat(257) + "@doe.example"
    };
    // TODO: Add request with invalid email

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Email missing', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": ""
    };
    // TODO: Add request with invalid email

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Email with special characters', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": "john!@doe.example"
    };
    // TODO: Add request with invalid email

    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Email with spaces', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": "john doe@example.com"

    };
    // TODO: Add request with invalid email
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

  test('Email with invalid domain', async ({ }) => {
    const body = {
      "first_name": "John",
      "last_name": "Doe",
      "address": {
        "street": "Street 1",
        "city": "City",
        "state": "State",
        "country": "Country",
        "postal_code": "1234AA"
      },
      "phone": "0987654321",
      "dob": "1970-01-01",
      "password": "SuperSecure@123",
      "email": "john@invaliddomain.com"
    };
    // TODO: Add request with invalid email
    const response = await apiRequest.post('/users/register', {
      data: body
    })
    expect(response.status()).toBe(422);
    const responseBody = await response.json();
    console.log(responseBody);
  });

});