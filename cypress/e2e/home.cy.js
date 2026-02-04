describe('Home page - Automation Exercise', () => {

  it('should load the home page successfully', () => {
    cy.visit('https://automationexercise.com')
    cy.contains('Full-Fledged practice website for Automation Engineers').should('be.visible')
  })

})
