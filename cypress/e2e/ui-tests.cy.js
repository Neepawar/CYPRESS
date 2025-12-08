 /// <reference types="cypress" />
describe('Material UI - Basic UI Tests', () => {
  it('Text fields should accept input values properly', () => {
    cy.visit('https://mui.com/material-ui/react-text-field/');
    const userName = 'Neel Pawar';
    const emailValue = 'neelpawar@612.com';
    const pinCode = '411021';
    cy.get('input[id="outlined-basic"]').first()
      .clear().type(userName).should('have.value', userName);
    cy.get('input[id="filled-basic"]').first()
      .clear().type(emailValue).should('have.value', emailValue);
    cy.get('input[id="standard-basic"]').first()
      .clear().type(pinCode).should('have.value', pinCode);
  });

  it('User should be able to choose an option from dropdown', () => {
    cy.visit('https://mui.com/material-ui/react-select/');
    cy.get('#demo-simple-select').scrollIntoView().click({force:true});
    cy.get('ul[role="listbox"]')
      .contains('Twenty')
      .click({force:true});
    cy.get('#demo-simple-select')
      .should('contain.text', 'Twenty');
  });

  it('Autocomplete should show & select suggestions', () => {

    cy.visit('https://mui.com/material-ui/react-autocomplete/');

    cy.get('input[aria-autocomplete="list"]').eq(0)
      .scrollIntoView()
      .type('The God', {delay:120});
    cy.get('li.MuiAutocomplete-option')
      .contains('The Godfather')
      .click({force:true});

    cy.get('input[aria-autocomplete="list"]')
      .eq(0).should('have.value','The Godfather');
  });

  it('Validating table data & content from MUI table', () => {

    cy.visit('https://mui.com/material-ui/react-table/');

    cy.get('table').first().as('tableBlock');
    cy.get('@tableBlock').find('tbody tr')
      .should('have.length.greaterThan', 2);
    cy.get('@tableBlock').find('tbody tr').each((row) =>{
      cy.wrap(row).find('td').first().invoke('text')
        .should('not.be.empty');
    });
  });
});
