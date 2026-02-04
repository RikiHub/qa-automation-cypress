describe('template spec', () => {
  it('passes', () => {
    cy.visit('https://example.cypress.io')
    cy.get('#navbar a.dropdown-toggle').click();
    cy.get('#navbar a[href="/commands/window"]').click();
    cy.get('#window div:nth-child(1) > h4 > a').click();
  })
})