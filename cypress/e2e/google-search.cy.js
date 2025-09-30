
describe('Rocket Raccoon', () => {

  it('Verify Image', () => {
    
    cy.visit('https://www.google.com')
    cy.get('#APjFqb').type('Rocket Raccoon - Marvel{enter}')
    cy.wait(50000)
    cy.get('h3').first().click()
  
    cy.wait(10000)
    //cy.screenshot('rocket-raccoon', { capture: 'viewport' });
    cy.matchImageSnapshot('rocket-raccoon', { capture: 'viewport' });

  })
})


