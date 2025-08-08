
describe('Sign-up',()=>{
it ('sign Up as main positive test case',()=>{
cy.visit('https://pdf-qa.valortech.co.mz');
//cy.visit('https://pdf-qa.valortech.co.mz/auth/sign-up', { failOnStatusCode: false });// //here we have to figure out why we are not diretly redirecting to sign up page 
 
cy.get('.loginLink').click();
cy.url().should('include', '/auth/sign-up'); 
 cy.get('#email').type('muqadasjaved101+test234@gmail.com');
 cy.get('#password').type('Qaaa@2222');
 cy.get('#c_password').type('Qaaa@2222');
 cy.get("input[type='checkbox']").check(); //check box 
 cy.contains('Sign Up').click();
  cy.get('#company-type').click()
  cy.get('li').contains('Corporate').click();      //dropdown with select option 
  // cy.get('#company-type').should('contain', 'Corporate');//
 cy.get('input[name="Company Name"]').type('dm112 company');
 cy.get('input[name="NUIT Number"]').type('234622035');
 cy.get('input[name="Commercial Registration Number"]').type('63593239523');
 cy.get('input[name="Company Address"]').type('lahoree street 11');
 cy.contains('Submit').click();
 cy.get('.logout-btn').click();
 
})
it.only('visit to admin and accept company',()=>{  // we are using it block in case we are redirecting to other link 

    cy.visit('https://pdf-qa-admin.valortech.co.mz/'); 
  cy.get('#email').type('admin@volartech.co');
 cy.get('#password').type('Test@1234');
 cy.get('.css-8i4dsq > .MuiButtonBase-root').click();
 //no of row and columns confirmation 
 cy.get("table[class='MuiTable-root css-1owb465']>tbody>tr").should('have.length','4');
 cy.get("table[class='MuiTable-root css-1owb465']>thead>tr>th").should('have.length','5');
 // check specific data from row 
 cy.get("table[class='MuiTable-root css-1owb465']>tbody>tr:nth-child(2)>td:nth-child(1)").contains("ZAaApta Tech");
 
//read all row and columns data from here 
cy.get("table[class='MuiTable-root css-1owb465']>tbody>tr")
.each(($row,index,$rows) =>{

cy.wrap($row).within(()=>{
 cy.get("td").each(($col,index,$cols)=>{
    cy.log($col.text()); 
    
 })

})

}
)
})
})


