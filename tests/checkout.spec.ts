import { test, expect } from '../fixtures/baseTest';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { checkoutData } from '../data/testData';

test.describe('Checkout Tests', () => {

  test('Successful checkout', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

    await inventoryPage.addBackpackToCart();
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    await checkoutPage.fillForm(
      checkoutData.firstName,
      checkoutData.lastName,
      checkoutData.postalCode
    );

    await checkoutPage.continue();
    await checkoutPage.finish();

    await expect(checkoutPage.successMessage).toHaveText('Thank you for your order!');
  });

  test('Checkout fails when first name is missing', async ({ loggedInPage }) => {
    const inventoryPage = new InventoryPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

    await inventoryPage.addBackpackToCart();
    await inventoryPage.goToCart();
    await cartPage.clickCheckout();

    await checkoutPage.fillForm('', 'Yasser', '12345');
    await checkoutPage.continue();

    await expect(checkoutPage.errorMessage).toBeVisible();
  });

});
