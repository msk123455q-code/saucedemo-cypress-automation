class InventoryPage {
  getTitle() { return cy.get('[data-test="title"]'); }
  getInventoryItems() { return cy.get('[data-test="inventory-item"]'); }
  
  clickProductByName(productName) {
    cy.contains('[data-test="inventory-item-name"]', productName).click();
  }
}
export default InventoryPage;