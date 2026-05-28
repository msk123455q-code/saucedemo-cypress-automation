class ProductPage {
  getProductName() { return cy.get('[data-test="inventory-item-name"]'); }
  getProductPrice() { return cy.get('[data-test="inventory-item-price"]'); }
  getBackButton() { return cy.get('[data-test="back-to-products"]'); }
}
export default ProductPage;