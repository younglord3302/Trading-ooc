import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  test('should allow user to register and login', async ({ page }) => {
    // Navigate to the app
    await page.goto('http://localhost:5173');

    // Should redirect to login page
    await expect(page).toHaveURL(/.*login/);

    // Click register link
    await page.click('text=sign in to existing account');

    // Fill registration form
    const timestamp = Date.now();
    const username = `testuser${timestamp}`;
    const email = `test${timestamp}@example.com`;

    await page.fill('input[name="username"]', username);
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', 'password123');
    await page.fill('input[name="confirmPassword"]', 'password123');

    // Submit registration
    await page.click('button[type="submit"]');

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);

    // Should show welcome message
    await expect(page.locator('text=Welcome')).toBeVisible();

    // Logout
    await page.click('text=Logout');

    // Should redirect to login
    await expect(page).toHaveURL(/.*login/);

    // Login with the created account
    await page.fill('input[name="email"]', email);
    await page.fill('input[name="password"]', 'password123');

    // Submit login
    await page.click('button[type="submit"]');

    // Should redirect to dashboard
    await expect(page).toHaveURL(/.*dashboard/);

    // Should show welcome message with username
    await expect(page.locator(`text=Welcome, ${username}`)).toBeVisible();
  });

  test('should show error for invalid login', async ({ page }) => {
    // Navigate to login page
    await page.goto('http://localhost:5173/login');

    // Try to login with invalid credentials
    await page.fill('input[name="email"]', 'invalid@example.com');
    await page.fill('input[name="password"]', 'wrongpassword');

    // Submit login
    await page.click('button[type="submit"]');

    // Should show error message
    await expect(page.locator('text=Invalid credentials')).toBeVisible();

    // Should stay on login page
    await expect(page).toHaveURL(/.*login/);
  });

  test('should navigate between login and register pages', async ({ page }) => {
    // Start on login page
    await page.goto('http://localhost:5173/login');

    // Click register link
    await page.click('text=create a new account');

    // Should be on register page
    await expect(page).toHaveURL(/.*register/);
    await expect(page.locator('text=Create your account')).toBeVisible();

    // Click login link
    await page.click('text=sign in to existing account');

    // Should be back on login page
    await expect(page).toHaveURL(/.*login/);
    await expect(page.locator('text=Sign in to your account')).toBeVisible();
  });
});
