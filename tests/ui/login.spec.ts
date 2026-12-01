import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { InventoryPage } from '../../pages/InventoryPage';
import { validUser, invalidUser, lockedUser } from '../../utils/loginData';

test.describe('Login functionality', () => {

  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.navigate();
  });

  test('should successfully login with valid credentials', async ({ page }) => {
    await loginPage.login(validUser.username, validUser.password);
    await expect(page).toHaveURL(/inventory.html/);
    await expect(inventoryPage.title)
      .toContainText('Products');
  });

  test('should display an error with invalid credentials', async () => {
    await loginPage.login(invalidUser.username, invalidUser.password);
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.loginErrorMessage)
      .toContainText('Username and password do not match');
  });

  test('should prevent login with a locked user', async ({ page }) => {
    await loginPage.login(lockedUser.username, lockedUser.password);
    await expect(loginPage.loginErrorMessage).toBeVisible();
    await expect(loginPage.loginErrorMessage)
      .toContainText('Sorry, this user has been locked out');
    await expect(page).toHaveURL(/\/$/);
  });

});