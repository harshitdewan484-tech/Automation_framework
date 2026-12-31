import { test, expect } from '@fixtures/test.fixture';

test.describe('Home Page (Web)', () => {
  test('should open home page and navigate to docs', async ({ homePage }) => {
    await homePage.open();
    await expect(homePage.getStartedLink).toBeVisible();

    await homePage.clickGetStarted();
    await homePage.expectUrlContains(/.*intro/);
  });
});
