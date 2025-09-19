import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /payment/check', () => {
  test('positive', async ({ }) => {
    // TODO: Add request and assertions here
  });

  test('Missing bank_name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing credit_card_number in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing gift_card_number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing monthly_installments in monthly installments payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for expiration_date in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for cvv in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for account_number in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for gift_card_number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for validation_code in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for account_name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for card_holder_name in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for gift_card_number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for monthly_installments in monthly installments payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for bank_name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for credit_card_number in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for gift_card_number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for monthly_installments in monthly installments payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field account_name in bank payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field expiration_date in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field cvv in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field card_holder_name in credit card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field gift_card_number in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field validation_code in gift card payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field monthly_installments in monthly installments payment details', async ({ }) => {
    // TODO: Add request with invalid payment_details
  });

});
