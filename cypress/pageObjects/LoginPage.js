class LoginPage {
  getUsernameInput() { return cy.get('[data-test="username"]'); }
  getPasswordInput() { return cy.get('[data-test="password"]'); }
  getLoginButton() { return cy.get('[data-test="login-button"]'); }
  getErrorMessage() { return cy.get('[data-test="error"]'); }

  visit() {
    cy.visit('https://www.saucedemo.com/');
  }

  login(username, password) {
    if (username) this.getUsernameInput().type(username);
    if (password) this.getPasswordInput().type(password);
    this.getLoginButton().click();
  }
}
export default LoginPage;