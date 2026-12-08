describe('Portfolio Spotlight', () => {
  it('takes a visitor from the home page to the Projects page', () => {
    cy.visit('/');
    cy.contains('h2', 'Portfolio Spotlight').should('be.visible');
    cy.screenshot('portfolio-spotlight-home');
    cy.contains('a', 'View featured projects').click();
    cy.location('hash').should('eq', '#/projects');
    cy.contains('h1', 'Different problems. The same curiosity.').should('be.visible');
    cy.screenshot('portfolio-spotlight-projects');
  });
});
