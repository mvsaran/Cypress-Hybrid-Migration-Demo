describe('Hybrid Migration - Checkout', () => {
  it('checkout with hybrid approach', () => {
    // Layer 1: Keep business utilities in code (API login)
    cy.loginByApi()
    
    // Proceed to app
    cy.visit('/products')

    // Layer 2: Use cy.prompt() only for UI intent (Flaky/Changing parts)
    cy.prompt([
      'Add the first backpack product to the cart',
      'Open the cart',
      'Click the checkout button',
      'Fill shipping details with valid user information',
      'Complete the purchase',
      'Confirm the order success message is visible'
    ])
  })
})
