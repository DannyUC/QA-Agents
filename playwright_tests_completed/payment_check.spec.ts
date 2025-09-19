import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /payment/check', () => {
  test('positive', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request and assertions here
  });

  test('Missing bank_name in bank payment details', async ({ }) => {
    const body = {
  "payment_method": "bank-transfer",
  "payment_details": {
    "bank_name": null,
    "account_name": "John",
    "account_number": "123456789"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing credit_card_number in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890",
    "validation_code": "ABCDE"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "payment_method": "buy-now-pay-later",
  "payment_details": {
    "monthly_installments": "3"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for expiration_date in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for cvv in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for account_number in bank payment details', async ({ }) => {
    const body = {
  "payment_method": "bank-transfer",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "John Doe",
    "account_number": "123456789"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890123456",
    "validation_code": "ABCDE12345"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Invalid format for validation_code in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890123456",
    "validation_code": "invalid_format"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for account_name in bank payment details', async ({ }) => {
    const body = {
  "payment_method": "bank-transfer",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "John Doe Exceeding MaxLength for Account Name",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for card_holder_name in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234 5678 9012 3456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890123456", // Exceeding maxLength
    "validation_code": "ABCD1234"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding maxLength for monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "payment_method": "buy-now-pay-later",
  "payment_details": {
    "monthly_installments": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for bank_name in bank payment details', async ({ }) => {
    const body = {
  "payment_method": "bank-transfer",
  "payment_details": {
    "bank_name": "ABC Bank",
    "account_name": "John Doe",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for credit_card_number in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456", // Exceeding minLength
    "expiration_date": "12/25",
    "cvv": "123",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890",
    "validation_code": "ABCDE12345"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Exceeding minLength for monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "payment_method": "buy-now-pay-later",
  "payment_details": {
    "monthly_installments": "12"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field account_name in bank payment details', async ({ }) => {
    const body = {
  "payment_method": "bank-transfer",
  "payment_details": {
    "bank_name": "Bank of America",
    "account_name": "",
    "account_number": "1234567890"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field expiration_date in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "",
    "cvv": "123",
    "card_holder_name": "John"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field cvv in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234 5678 9012 3456",
    "expiration_date": "12/23",
    "cvv": "",
    "card_holder_name": "John Doe"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field card_holder_name in credit card payment details', async ({ }) => {
    const body = {
  "payment_method": "credit-card",
  "payment_details": {
    "credit_card_number": "1234567890123456",
    "expiration_date": "12/23",
    "cvv": "123",
    "card_holder_name": ""
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field gift_card_number in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890",
    "validation_code": "ABCDE12345"
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field validation_code in gift card payment details', async ({ }) => {
    const body = {
  "payment_method": "gift-card",
  "payment_details": {
    "gift_card_number": "1234567890123456",
    "validation_code": ""  // This field is intentionally left empty for the negative test
  }
};
    // TODO: Add request with invalid payment_details
  });

  test('Missing required field monthly_installments in monthly installments payment details', async ({ }) => {
    const body = {
  "payment_method": "buy-now-pay-later",
  "payment_details": {
    "monthly_installments": "3"
  }
};
    // TODO: Add request with invalid payment_details
  });

});