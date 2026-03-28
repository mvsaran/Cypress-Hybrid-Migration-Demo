describe('Hybrid Approach - UI Authoring Acceleration', () => {
  it('hybrid login with prompt', () => {
    cy.visit('/login')

    // Layer 2: Use cy.prompt() only for UI intent (Flaky/New pages)
    cy.prompt([
      'Fill in the username field with standard_user',
      'Fill in the password field with secret_sauce',
      'Click the Login button',
      'Confirm "Products" is visible'
    ])
  })
})
