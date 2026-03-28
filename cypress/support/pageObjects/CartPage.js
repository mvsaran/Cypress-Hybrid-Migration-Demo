class CartPage {
    getBackpackAddToCart() {
      return cy.get('[data-test=add-to-cart-backpack]');
    }
  
    getShoppingCartLink() {
      return cy.get('[data-test=shopping-cart-link]');
    }
  
    getCheckoutButton() {
      return cy.get('[data-test=checkout-button]');
    }
  
    getFirstNameInput() {
      return cy.get('[data-test=firstName]');
    }
  
    getLastNameInput() {
      return cy.get('[data-test=lastName]');
    }
  
    getPostalCodeInput() {
      return cy.get('[data-test=postalCode]');
    }
  
    getContinueButton() {
      return cy.get('[data-test=continue]');
    }
  }
  
  export default new CartPage();
