describe('Angular Tracking App', () => {
  beforeEach(() => {
    cy.visit('http://localhost:4200');
  });

  it('should display the application title', () => {
    cy.contains('Mi Aplicación Angular con Tracking');
  });

  it('should have interactive components', () => {
    cy.get('app-map-component').should('exist');
    cy.get('app-animated-component').should('exist');
    cy.get('app-click-stats').should('exist');
  });

  it('should track clicks and update statistics', () => {
    cy.get('[appClickTracker]').first().click();

    cy.contains('Contador Total').should('exist');
  });
});