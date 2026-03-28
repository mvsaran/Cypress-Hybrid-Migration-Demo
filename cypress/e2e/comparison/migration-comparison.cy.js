describe('Phase 3: Self-healing demonstration', () => {

  // A demonstration flow where user manually changes the CSS class or data-test id on a button,
  // showing the traditional selector fails but cy.prompt() heals the test.
  
  it('traditional selector test fails (run after modifying app UI)', () => {
    cy.visit('/login')
    cy.get('[data-test=username]').type('standard_user')
    cy.get('[data-test=password]').type('secret_sauce')
    
    // DELIBERATE FAILURE: If you go to public/index.html and change "data-test=login-button" to "data-test=submit",
    // this traditional hardcoded line will crash, needing maintenance.
    cy.get('[data-test=login-button]').click()
  })

  it('cy.prompt() flow heals/regenerates (robust to UI mutations)', () => {
    cy.visit('/login')

    // AI HEALING: If you change "data-test=login-button" to "data-test=submit",
    // this prompt STILL matches "Click the Login button" visibly on the screen.
    cy.prompt([
      'Fill in the username field with standard_user',
      'Fill in the password field with secret_sauce',
      'Click the Login button',
      'Confirm "Products" is visible'
    ])
  })
})
