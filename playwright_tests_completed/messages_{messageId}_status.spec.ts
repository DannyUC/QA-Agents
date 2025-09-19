import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('PUT /messages/{messageId}/status', () => {
  test('positive', async ({ }) => {
    const body = {
  "status": "IN_PROGRESS"
};
    // TODO: Add request and assertions here
  });

});