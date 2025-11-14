describe('Apollo.ee UI testid', () => {

  // Juhul kui test failib teeb cypress testist pildi ning salvestab selle cypress/screenshots kausta
  afterEach(function() {
  // `this.currentTest.state` on 'failed' kui test ebaõnnestus
  if (this.currentTest && this.currentTest.state === 'failed') {
  const name = this.currentTest.title.replace(/[^a-z0-9\-_ ]/gi, '')
  cy.screenshot(name, { capture: 'runner' })
  }
  })
  
  
  // Test 1 – Avalehe laadimine
  it('Avaleht avaneb ja pealkiri on nähtav', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains("Nõustun küpsistega").click({force: true})
    cy.contains('Tasuta tarne kauplusesse').should('be.visible')
  })

  // Test 3 – Kontrollib nuppude olemasolu.
  it('Checks categories on the website', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains("Nõustun küpsistega").click({force: true})
    cy.contains('Tasuta tarne kauplusesse');
    cy.contains('14-päevane tagastusõigus');
    cy.contains('Tasuta tagastamine');
  })

  // Test 3 -  Navigeerib kasustustingimuste leheküljele
    it('Navigeerib kategooria "Tasuta tarne kauplusesse" lehele', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains("Nõustun küpsistega").click({force: true})
    cy.contains('Tasuta tarne kauplusesse').click({force: true})
    cy.url().should('include', '/et/help#Kasutustingimused')
    cy.contains('Korduma kippuvad küsimused').should('be.visible')
  })
  


    // Test 4 – Kerib lehe footeri juurde ja vajutab "Tule tööle" nupule
    // Test peab avama uue lehe tööle tuleku kohta.
    it('Kerib footerini ja avab Uudised lehe', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains('Nõustun').click({ force: true })
    cy.scrollTo('bottom')
    cy.contains('Tule tööle').click({ force: true })
})

    // Test 5 – Kerib lehe headeri juurde ja vajutab "Sisene" nupule

    it('Kerib headerini ja avab Sisene lehe', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains('Nõustun').click({ force: true })
    cy.scrollTo('top')
    cy.contains('Sisene').click({ force: true })
})
    
    
  //Keerulisem test.

    it('Kerib headerini ja avab Töö lehe (Peab failima)', () => {
    cy.visit('https://www.apollo.ee')
    cy.contains('Nõustun').click({ force: true })
    cy.scrollTo('top')
    cy.contains('Test').click({ force: true })
})
    

})
