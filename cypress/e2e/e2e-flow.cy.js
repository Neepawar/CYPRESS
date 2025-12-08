describe('UI + API End to End user flow', ()=>{

  it('Fill form → Send API request → Validate result', ()=>{
    cy.visit('https://mui.com/material-ui/react-text-field/');

    const inputName = "Neel";
    const inputJob = "QA Intern";
    cy.get('input[id="outlined-basic"]')
      .first().type(inputName).should('have.value',inputName);

    cy.get('input[id="filled-basic"]')
      .first().type(inputJob).should('have.value',inputJob);
    cy.request({
      method:'POST',
      url:'https://reqres.in/api/users',
      failOnStatusCode:false,
      body:{ inputName, inputJob }
    }).then(res=>{
      expect([201,403]).to.include(res.status);
      if(res.status===201){
        expect(res.body).to.have.property('id');
        expect(new Date(res.body.createdAt)).to.not.be.NaN;
      }
    });
  });});
