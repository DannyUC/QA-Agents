import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /invoices', () => {
  test('positive', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "1234567890",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request and assertions here
  });

  test('Missing 'billing_street' field', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Empty 'billing_street' field', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Invalid data type for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Exceeding maxLength for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Below minLength for 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Special characters in 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Numeric characters in 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Whitespace at the beginning of 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Whitespace at the end of 'billing_street'', async ({ }) => {
    // TODO: Add request with invalid billing_street
  });

  test('Leading/trailing whitespace in 'billing_street'', async ({ }) => {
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

  test('Missing 'billing_state' field', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Empty 'billing_state' field', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Invalid data type for 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Exceeding maxLength for 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Below minLength for 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Invalid format for 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Invalid characters in 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Special characters in 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Whitespace at the beginning of 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Whitespace at the end of 'billing_state'', async ({ }) => {
    // TODO: Add request with invalid billing_state
  });

  test('Missing 'billing_country' field', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Empty 'billing_country' field', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Invalid data type for 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Exceeding maxLength for 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Below minLength for 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Invalid format for 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Invalid country code for 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Special characters in 'billing_country'', async ({ }) => {
    // TODO: Add request with invalid billing_country
  });

  test('Leading/trailing spaces in 'billing_country'', async ({ }) => {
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

  test('Missing 'cart_id' field in request', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Sending empty string as 'cart_id'', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Sending integer value as 'cart_id'', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Sending special characters in 'cart_id'', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Sending 'cart_id' exceeding maxLength', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Sending 'cart_id' below minLength', async ({ }) => {
    // TODO: Add request with invalid cart_id
  });

  test('Missing bank_name in bank payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main Street",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "bank-transfer",
  "cart_id": "987654321",
  "payment_details": {
    "bank_name": "",
    "account_name": "John Doe",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing credit_card_number in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "12345",
  "payment_details": {
    "credit_card_number": null,
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "gift-card",
  "cart_id": "1234567890",
  "payment_details": {
    "gift_card_number": "987654321",
    "validation_code": "123456"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "buy-now-pay-later",
  "cart_id": "12345",
  "payment_details": {
    "monthly_installments": "3"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for expiration_date in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "1234567890",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "13/25", // Invalid format for expiration_date
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for cvv in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "1234567890",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "1234",  // This is the modified field for the negative test
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for account_number in bank payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "bank-transfer",
  "cart_id": "1234567890",
  "payment_details": {
    "bank_name": "Chase Bank",
    "account_name": "John Doe",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "gift-card",
  "cart_id": "12345",
  "payment_details": {
    "gift_card_number": "1234567890123456",
    "validation_code": "987654"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for validation_code in gift card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "gift-card",
  "cart_id": "1234567890",
  "payment_details": {
    "gift_card_number": "1234567890123456",
    "validation_code": "INVALID"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for account_name in bank payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "bank-transfer",
  "cart_id": "1234567890",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "John",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for card_holder_name in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "1234567890",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "buy-now-pay-later",
  "cart_id": "1234567890",
  "payment_details": {
    "monthly_installments": "12"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for bank_name in bank payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "bank-transfer",
  "cart_id": "987654321",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "John Doe",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for credit_card_number in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "1234567890",
  "payment_details": {
    "credit_card_number": "1234567890123456",  // Exceeding minLength
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "gift-card",
  "cart_id": "1234567890",
  "payment_details": {
    "gift_card_number": "1234567890123456", // Exceeding minLength
    "validation_code": "987654"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "buy-now-pay-later",
  "cart_id": "1234567890",
  "payment_details": {
    "monthly_installments": "3"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field account_name in bank payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "bank-transfer",
  "cart_id": "1234567890",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "",
    "account_number": "123456789"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field expiration_date in credit card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "credit-card",
  "cart_id": "ABC123",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "", // Missing required field
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "gift-card",
  "cart_id": "1234567890",
  "payment_details": {
    "gift_card_number": "9876543210",
    "validation_code": "123456"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "billing_street": "123 Main St",
  "billing_city": "New York",
  "billing_state": "NY",
  "billing_country": "USA",
  "billing_postal_code": "10001",
  "payment_method": "buy-now-pay-later",
  "cart_id": "1234567890",
  "payment_details": {
    "monthly_installments": "3"
  }
};
    // TODO: Add request with invalid payment_details
  });

});