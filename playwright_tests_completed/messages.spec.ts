import { test, expect, request } from '@playwright/test';

let apiRequest
test.beforeAll(async () => {
  apiRequest = await request.newContext();
});

test.describe('POST /messages', () => {
  test('positive', async ({ }) => {
    const body = {
  "required": [],
  "properties": {}
};
    // TODO: Add request and assertions here
  });

});