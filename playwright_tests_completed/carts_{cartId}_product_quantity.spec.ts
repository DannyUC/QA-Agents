import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PUT /carts/{cartId}/product/quantity', () => {
  test('positive', async ({ }) => {
    const body = {
  "product_id": "01HHJC7RERZ0M3VDGS6X9HM33A",
  "quantity": 1
};
    // TODO: Add request and assertions here
  });

});