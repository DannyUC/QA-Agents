import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /user/createWithArray', () => {
  test('positive', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, optional)
    //   username: string (required)
    //   firstName: string (required)
    //   lastName: string (required)
    //   email: string (required)
    //   password: string (required)
    //   phone: string (optional)
    //   userStatus: integer (format: int32, optional)
    // Expected status code: 200
  });

  test('negative - missing username', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, optional)
    //   username: string (required)
    //   firstName: string (required)
    //   lastName: string (required)
    //   email: string (required)
    //   password: string (required)
    //   phone: string (optional)
    //   userStatus: integer (format: int32, optional)
    // Expected status code: 400 (missing required field: username)
  });

  test('negative - missing firstName', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, optional)
    //   username: string (required)
    //   firstName: string (required)
    //   lastName: string (required)
    //   email: string (required)
    //   password: string (required)
    //   phone: string (optional)
    //   userStatus: integer (format: int32, optional)
    // Expected status code: 400 (missing required field: firstName)
  });

  test('negative - invalid email format', async ({ }) => {
    // Hint: Use a request body as follows:
    //   id: integer (format: int64, optional)
    //   username: string (required)
    //   firstName: string (required)
    //   lastName: string (required)
    //   email: string (required)
    //   password: string (required)
    //   phone: string (optional)
    //   userStatus: integer (format: int32, optional)
    // Expected status code: 400 (invalid field: email)
  });
});