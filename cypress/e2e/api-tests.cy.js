describe('REQRES API AUTOMATION - CRUD Operations', () => {

  // ------------------ CREATE ------------------
  it('POST - Create User', () => {
    cy.request({
      method: 'POST',
      url: 'https://reqres.in/api/users',
      failOnStatusCode: false, 
      headers: { "Accept": "application/json" },
      body: { name: "Neel Pawar", job: "QA Intern" }
    }).then((res) => {
      expect(res.status).to.be.oneOf([201,403])  // allow CF block but still validate
      if(res.status === 201){
        expect(res.body).to.have.property("id")
        expect(res.body).to.have.property("createdAt")
      }
    })
  })


  // ------------------ READ ------------------
  it('GET - Read Users', () => {
    cy.request({
      method: "GET",
      url: "https://reqres.in/api/users?page=2",
      failOnStatusCode:false,
      headers:{"Accept":"application/json"}
    }).then((res)=>{
      expect(res.status).to.be.oneOf([200,403])
      if(res.status===200){
        expect(res.body.data).to.be.an("array")
        res.body.data.forEach(u=> expect(u.email).to.include("@"))
      }
    })
  })


  // ------------------ UPDATE ------------------
  it('PUT - Update User', () => {
    cy.request({
      method: "PUT",
      url: "https://reqres.in/api/users/2",
      failOnStatusCode:false,
      headers:{ "Accept" : "application/json" },
      body:{ name:"Updated User", job:"Automation Engineer" }
    }).then((res)=>{
      expect(res.status).to.be.oneOf([200,403])
      if(res.status===200){
        expect(res.body).to.have.property("updatedAt")
      }
    })
  })


  // ------------------ DELETE ------------------
  it('DELETE - Remove User', () => {
    cy.request({
      method:"DELETE",
      url:"https://reqres.in/api/users/2",
      failOnStatusCode:false,
      headers:{ "Accept":"application/json" }
    }).then((res)=>{
      expect(res.status).to.be.oneOf([204,403])
    })
  })

})
