import { test, expect } from '../fixtures/baseTest';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Logout Test', () => {

  test('User can logout successfully', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);

    await inventoryPage.logout();

    await expect(loggedInPage).toHaveURL('/');
  });

});
