describe('Practice Form',()=>{
     beforeEach(() => {
    Cypress.on('uncaught:exception', (err, runnable) => {
      return false;
    });
  });

it.only ('Automate Form',()=>{

    cy.visit('https://demoqa.com/automation-practice-form');

    cy.get('#firstName').type('Muqadas');
    cy.get('#lastName').type('Javed');
    cy.get('#userEmail').type('juwerah@yopmail.com');
    cy.contains('label', 'Male').click(); //radio buttons
    cy.get('#userNumber').type('12309812345');
   // cy.get('#dateOfBirthInput').clear().type('02 Jun 2025').should('have.value','02 Jun 2025');
   cy.get('.subjects-auto-complete__value-container').type('computer');
    cy.get('#hobbies-checkbox-1').should('have.value','1').check({force:true}); //check box 
   //cy.contains('#hobbies-checkbox-1').check().should("be.visible");
   // const filename ='supplier.jpeg'; //upload file 
    cy.get('#uploadPicture').selectFile('cypress/fixtures/supplier.jpeg'); 
    cy.get('#currentAddress').type('lahore');
   // cy.get('#state').click().select('Uttar Pradesh').should('have.value','Uttar Pradesh'); //drop down 
    // cy.get('#city').click().select('Agra').should('have.value','Agra');
     cy.get('#state').click(); 
cy.get('.css-1uccc91-singleValue').contains('Uttar Pradesh').click(); 
cy.get('#city').click(); 
cy.get('. css-1uccc91-singleValue').contains('Delhi').click(); 
cy.get('submit').click();

})
it('internet website',()=>{   // to run just specific it block 
  cy.visit('https://the-internet.herokuapp.com/login');
})
 
})  