import LoginPage from '../../support/pageObjects/LoginPage';

describe('Traditional Coded Flow', () => {
  it('traditional login using page objects', () => {
    cy.visit('/login');
    LoginPage.login('standard_user', 'secret_sauce');
    cy.contains('Products').should('be.visible');
  });

  it('traditional checkout', () => {
    cy.visit('/login');
    LoginPage.login('standard_user', 'secret_sauce');
    
    // Add product
    cy.get('[data-test=add-to-cart-backpack]').click();
    
    // Open cart
    cy.get('[data-test=shopping-cart-link]').click();
    
    // Checkout
    cy.get('[data-test=checkout-button]').click();
    
    // Fill shipping details
    cy.get('[data-test=firstName]').type('John');
    cy.get('[data-test=lastName]').type('Doe');
    cy.get('[data-test=postalCode]').type('12345');
    
    // Complete purchase
    cy.get('[data-test=continue]').click();
    
    // Assert success
    cy.contains('Order Confirmed!', { matchCase: false }).should('be.visible');
  });
});
