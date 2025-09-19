import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /users/register', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Test empty value for "first_name"', async ({ }) => {
    // TODO: Add request with invalid first_name
  });

  test('Test null value for "first_name"', async ({ }) => {
    // TODO: Add request with invalid first_name
  });

  test('Test integer value for "first_name"', async ({ }) => {
    // TODO: Add request with invalid first_name
  });

  test('Test string value exceeding maximum length for "first_name"', async ({ }) => {
    // TODO: Add request with invalid first_name
  });

  test('Test string value with special characters for "first_name"', async ({ }) => {
    // TODO: Add request with invalid first_name
  });

  test('Test case: last_name is not a string', async ({ }) => {
    // TODO: Add request with invalid last_name
  });

  test('Test case: last_name exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid last_name
  });

  test('Test case: last_name is an empty string', async ({ }) => {
    // TODO: Add request with invalid last_name
  });

  test('Test case: last_name is null', async ({ }) => {
    // TODO: Add request with invalid last_name
  });

  test('Test case: last_name is missing', async ({ }) => {
    // TODO: Add request with invalid last_name
  });

  test('Missing "street" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Missing "city" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Missing "state" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Missing "country" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Missing "postal_code" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Empty "street" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Empty "city" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Empty "state" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Empty "country" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Empty "postal_code" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Exceeding maxLength for "street" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Exceeding maxLength for "city" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Exceeding maxLength for "state" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Exceeding maxLength for "country" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Exceeding maxLength for "postal_code" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid format for "postal_code" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid type for "street" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid type for "city" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid type for "state" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid type for "country" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Invalid type for "postal_code" field', async ({ }) => {
    // TODO: Add request with invalid address
  });

  test('Phone number exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid phone
  });

  test('Phone number is not a string', async ({ }) => {
    // TODO: Add request with invalid phone
  });

  test('Phone number is empty', async ({ }) => {
    // TODO: Add request with invalid phone
  });

  test('Phone number contains special characters', async ({ }) => {
    // TODO: Add request with invalid phone
  });

  test('Phone number is less than minimum length', async ({ }) => {
    // TODO: Add request with invalid phone
  });

  test('dob is not provided', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is empty string', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is not a string', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is not in date format', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is not a valid date', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is before 18 years ago', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('dob is after 75 years ago', async ({ }) => {
    // TODO: Add request with invalid dob
  });

  test('Invalid email format', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email exceeding maximum length', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email missing', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with special characters', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with spaces', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with invalid domain', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with invalid TLD', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with invalid username', async ({ }) => {
    // TODO: Add request with invalid email
  });

  test('Email with invalid format', async ({ }) => {
    // TODO: Add request with invalid email
  });

});
