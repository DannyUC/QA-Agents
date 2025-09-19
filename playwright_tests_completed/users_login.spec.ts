import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /users/login', () => {
  test('positive', async ({ }) => {
    const body = {
  "email": "customer@practicesoftwaretesting.com",
  "password": "welcome01"
};
    // TODO: Add request and assertions here
  });

});