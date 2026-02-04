describe('Home page - Automation Exercise', () => {

  beforeEach(() => {
    cy.visit('https://automationexercise.com')
  })

  it('should load the home page successfully', () => {
    cy.contains('Full-Fledged practice website for Automation Engineers')
      .should('be.visible')
  })

  it('should navigate to Login page when clicking Signup / Login', () => {
    cy.contains('Signup / Login').click()
    cy.url().should('include', '/login')
    cy.contains('Login to your account').should('be.visible')
  })

})
