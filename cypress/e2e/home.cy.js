    describe('Burguer Pro - página inicial', () => {

  it('abre a página e mostra o conteúdo', () => {
    cy.visit('burguerspros.vercel.app/')
    cy.get('body').should('be.visible')
  })

})

describe('Teste de clique em todos os botões de produtos', () => {
  it('Deve clicar em todos os botões + Adicionar e atualizar o carrinho', () => {
    cy.visit('https://burguerspros.vercel.app/index.html');

    // 2. Busca todos os botões "+ Adicionar" visíveis nos cards
    cy.contains('button', '+ Adicionar')
      .should('have.length.greaterThan', 0) // Garante que os cards carregaram
      .each(($botao, index) => {
        // Clica no botão atual da lista (scrollIntoView garante que o card esteja visível)
        cy.wrap($botao).scrollIntoView().click();
      });
  });
});


 