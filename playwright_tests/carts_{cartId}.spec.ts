import { test, expect, request } from '@playwright/test';

test.describe('DELETE /carts/{cartId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.delete('/carts/{cartId}');
    console.log(await response.text());
    expect(response.status()).toBe(204);
  });

});
