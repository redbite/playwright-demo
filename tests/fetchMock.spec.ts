import { test, expect } from '@playwright/test';

test('fetches and displays mocked API response', async ({ page }) => {
  // Navigate to the page using page.goto
  await page.goto('http://localhost:5173/');
  
  // Use page.getByRole to find the button
  const button = page.getByRole('button', { name: 'Fetch Mock Data' });
  await expect(button).toBeVisible();
  
  // Click the button to trigger the mock fetch
  await button.click();
  
  // Wait for the button text to change to "Loading..." using page.waitForSelector
  await page.waitForSelector('button:has-text("Loading...")');
  
  // Use page.locator to find the message element
  const message = page.locator('[data-testid="api-message"]');
  
  // Wait for the message to appear with the expected text
  await expect(message).toHaveText('Hello from the mock API!');
});