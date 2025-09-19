import { test, expect, request } from '@playwright/test';

test.describe('DELETE /carts/{cartId}/product/{productId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.delete('/carts/{cartId}/product/{productId}');
    console.log(await response.text());
    expect(response.status()).toBe(204);
  });

});
