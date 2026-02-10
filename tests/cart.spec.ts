import { test, expect } from '../fixtures/baseTest';
import { InventoryPage } from '../pages/InventoryPage';

test.describe('Cart Tests', () => {

  test('Add product to cart', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);

    await inventoryPage.addBackpackToCart();
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });

  test('Remove product from cart', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);

    await inventoryPage.addBackpackToCart();
    await inventoryPage.removeBackpack();
    await expect(inventoryPage.cartBadge).toHaveCount(0);
  });

});
