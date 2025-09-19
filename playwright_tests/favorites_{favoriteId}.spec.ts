import { test, expect, request } from '@playwright/test';

test.describe('DELETE /favorites/{favoriteId}', () => {
  test('positive test', async ({ }) => {
    const apiRequest = await request.newContext();
    const response = await apiRequest.delete('/favorites/{favoriteId}');
    console.log(await response.text());
    expect(response.status()).toBe(204);
  });

});
