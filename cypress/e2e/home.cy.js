    describe('Burguer Pro - página inicial', () => {

  it('abre a página e mostra o conteúdo', () => {
    cy.visit('http://127.0.0.1:5500/index.html')
    cy.get('body').should('be.visible')
  })

})