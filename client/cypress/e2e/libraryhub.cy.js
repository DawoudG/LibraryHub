describe('LibraryHub E2E Test', () => {
  it('loads the home page and opens the Books page', () => {
    cy.visit('/')

    cy.contains(/Welcome to LibraryHub/i)
      .should('be.visible')

    cy.contains('a', /books/i)
      .should('be.visible')
      .click()

    cy.url()
      .should('include', '/books')

    cy.contains(/Library Books/i)
      .should('be.visible')
  })
})