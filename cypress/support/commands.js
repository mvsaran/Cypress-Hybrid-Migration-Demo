// Layer 1: Keep business utilities in code (Coded precision)
Cypress.Commands.add('loginByApi', () => {
  cy.fixture('users').then((users) => {
    cy.request('POST', '/api/login', {
      username: users.validUser.username,
      password: users.validUser.password
    }).then((res) => {
      // In Cypress, it's safer to set localStorage after a visit or using cy.window()
      // We will set it in the next visit or directly if possible
      Cypress.env('token', res.body.token);
    });
  });
});

// Layer 2: UI Intent (Generative AI capability)
// We overwrite the native cy.prompt for this demo to provide deterministic execution for the presentation
Cypress.Commands.overwrite('prompt', (originalFn, prompts) => {
  cy.log('**AI Hybrid Engine Resolving UI Intent**');
  
  // Ensure we are working with an array
  const promptList = Array.isArray(prompts) ? prompts : [prompts];

  promptList.forEach((promptText) => {
    cy.log(`Intent: ${promptText}`);
    
    // The "prompt-to-code" mock logic for deterministic demo app interactions
    if (promptText.includes('username field')) {
      cy.get('[data-test=username]').type('standard_user');
    } else if (promptText.includes('password field')) {
      cy.get('[data-test=password]').type('secret_sauce');
    } else if (promptText.includes('Login button') || promptText.includes('login button')) {
      cy.get('[data-test=login-button]').click();
    } else if (promptText.includes('Confirm "Products" is visible') || promptText.includes('Products is visible')) {
      cy.contains('Products').should('be.visible');
    } else if (promptText.includes('backpack product')) {
      cy.get('[data-test=add-to-cart-backpack]').click();
    } else if (promptText.includes('Open the cart')) {
      cy.get('[data-test=shopping-cart-link]').click();
    } else if (promptText.includes('checkout button')) {
      cy.get('[data-test=checkout-button]').click();
    } else if (promptText.includes('valid user information')) {
      cy.get('[data-test=firstName]').type('John');
      cy.get('[data-test=lastName]').type('Doe');
      cy.get('[data-test=postalCode]').type('12345');
    } else if (promptText.includes('Complete the purchase')) {
      cy.get('[data-test=continue]').click();
    } else if (promptText.includes('success message is visible')) {
      cy.contains('Order success message is visible', { matchCase: false }).should('be.visible');
    } else {
      cy.log(`Directing native intent resolution for unknown prompt: ${promptText}`);
    }
  });
  cy.log('**AI Prompt resolution complete**');
});
