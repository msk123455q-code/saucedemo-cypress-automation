import LoginPage from '../pageObjects/LoginPage';
import InventoryPage from '../pageObjects/InventoryPage';
import ProductPage from '../pageObjects/ProductPage';

describe('SauceDemo E2E Automation Suite', () => {
  const loginPage = new LoginPage();
  const inventoryPage = new InventoryPage();
  const productPage = new ProductPage();

  beforeEach(() => {
    // This runs before every single test to open the website
    loginPage.visit();
  });

  // TASK 2: Automate Login Failure Scenario
  it('Should display an error message for invalid login credentials', () => {
    loginPage.login('locked_out_user', 'secret_sauce');
    
    // Check that the error element exists and contains the correct text
    loginPage.getErrorMessage()
      .should('be.visible')
      .and('contain', 'Sorry, this user has been locked out.');
  });

  // TASK 3: Automate Login Success Flow and Homepage Validation
  it('Should log in successfully and validate homepage components', () => {
    loginPage.login('standard_user', 'secret_sauce');

    // Validate that the web address changed to the inventory page
    cy.url().should('include', '/inventory.html');
    
    // Validate key UI elements on the homepage are visible
    inventoryPage.getTitle().should('have.text', 'Products');
    inventoryPage.getInventoryItems().should('have.length.greaterThan', 0);
  });

  // TASK 4: Automate Product Navigation and Validation
  it('Should navigate into a specific product page and validate details', () => {
    // Utilizing our custom command from Step 3 to bypass manual login typing
    cy.loginViaUI('standard_user', 'secret_sauce');

    const expectedProductName = 'Sauce Labs Backpack';
    const expectedProductPrice = '$29.99';

    // Click the specific item using our POM action
    inventoryPage.clickProductByName(expectedProductName);

    // Validate the inner item page contains correct matching data
    cy.url().should('include', '/inventory-item.html');
    productPage.getProductName().should('have.text', expectedProductName);
    productPage.getProductPrice().should('have.text', expectedProductPrice);

    // Click back button and confirm we are back home
    productPage.getBackButton().click();
    inventoryPage.getTitle().should('have.text', 'Products');
  });
});