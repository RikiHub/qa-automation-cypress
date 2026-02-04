describe('Login - Automation Exercise', () => {

  beforeEach(() => {
    cy.visit('https://automationexercise.com/login')
  })

  it('should display error message for invalid login', () => {
    cy.get('input[data-qa="login-email"]').type('fakeuser@test.com')
    cy.get('input[data-qa="login-password"]').type('wrongpassword')
    cy.get('button[data-qa="login-button"]').click()

    cy.contains('Your email or password is incorrect!')
      .should('be.visible')
  })

})
