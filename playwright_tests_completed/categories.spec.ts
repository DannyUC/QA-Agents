import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /categories', () => {
  test('positive', async ({ }) => {
    const body = {
  "name": "new category",
  "slug": "new-category"
};
    // TODO: Add request and assertions here
  });

});