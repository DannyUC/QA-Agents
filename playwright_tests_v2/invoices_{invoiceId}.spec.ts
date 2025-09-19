import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PATCH /invoices/{invoiceId}', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing 'billing_street' field', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Empty 'billing_street' field', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Exceeding maxLength for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Below minLength for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Invalid format for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Non-string value for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Missing 'billing_city' field', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Empty 'billing_city' field', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Invalid data type for 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Exceeding maxLength for 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Below minLength for 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Special characters in 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Numeric characters in 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Whitespace at the beginning of 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Whitespace at the end of 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Multiple spaces in 'billing_city'', async ({ }) => {
    // TODO: Add request with invalid billing_city
  });

  test('Empty billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Null billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Invalid data type for billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Exceeding maxLength for billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Below minLength for billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Invalid format for billing state', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Missing required billing state field', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Empty value for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Null value for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Integer value for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Boolean value for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Array value for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Exceeding maxLength for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Below minLength for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Invalid format for billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Missing required field billing_country', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Missing 'billing_postal_code' field', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Empty 'billing_postal_code' field', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Invalid data type for 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Exceeding maxLength for 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Below minLength for 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Invalid format for 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Invalid characters in 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Special characters in 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Leading/trailing spaces in 'billing_postal_code'', async ({ }) => {
    // TODO: Add request with invalid billing_postal_code
  });

  test('Test case: Verify that 'cart_id' field is not provided in the request', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field is provided as an empty string', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field is provided as a number', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field exceeds maximum length', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field is below minimum length', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field contains special characters', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field is not in the correct format', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Test case: Verify that 'cart_id' field is not of type string', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Missing bank name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing credit card number in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing gift card number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing monthly installments in payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid expiration date format in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid CVV format in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid account number format in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid validation code format in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for account name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for card holder name in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for gift card number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for monthly installments in payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for bank name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for credit card number in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for gift card number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for monthly installments in payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field in CashOnDeliveryDetails', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

});
