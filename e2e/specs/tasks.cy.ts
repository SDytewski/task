describe('Taskmaker', () => {
  it('adds a task and clears the entry field', () => {
    const taskName = 'Practice Cypress and TypeScript';
    const taskInput = '[placeholder="Type a to do task"]';

    cy.visit('/task/');
    cy.get(taskInput).type(taskName);
    cy.contains('button', /^send$/i).click();

    cy.contains('li', taskName).should('be.visible');
    cy.get(taskInput).should('have.value', '');
  });
});
