Cypress.on('uncaught:exception', (err) => {
  // Ignora erros de rede/fetch da API ou scripts de terceiros/iframes
  if (
    err.message.includes('Failed to fetch') ||
    err.message.includes('NetworkError') ||
    err.message.includes('Script error')
  ) {
    return false
  }
})

describe('Testes da Aplicação Burguer Pro', () => {
  beforeEach(() => {
    cy.visit('https://burguerspros.vercel.app/')
  })

  describe('Header', () => {
    it('Clica na logo e valida se funciona como link para o início', () => {
      cy.scrollTo('bottom')
      cy.get('header a, nav a').first().should('be.visible').click()
      cy.url().should('include', 'burguerspros.vercel.app')
      cy.window().its('scrollY').should('equal', 0)
    })

    it('Valida botão do carrinho', () => {
      // clica no botão pedidos do header
      cy.get('header div.container-fluid button').click()
      // esperar carregar o offcanvas
      cy.wait(1500)
      // dentro do offcanvas clica no X para fechar o carrinho
      cy.get('#carrinhoOffcanvas .btn-close').click()
    })
  })

  describe('Section da Promoção Principal e Carrossel', () => {
    it('Valida o botão Fazer pedido', () => {
      cy.get('main section.promocao-princ button.btn a')
        .should('be.visible')
        .and('have.attr', 'href', 'https://wa.me')
        .and('have.attr', 'target', '_blank')
    })

    it('Valida os botões NEXT E PREV do carrossel', () => {
      cy.get('main .carousel-control-next').click()
      cy.get('main .carousel-item').eq(1).should('have.class', 'active')
      cy.get('main .carousel-control-prev').click()
      cy.get('main .carousel-item').eq(0).should('have.class', 'active')
    })

    it('Valida os botões INDICATORS do carrossel', () => {
      // clica no carousel indicator 2
      cy.get('main .carousel-indicators button').eq(1).click()
      cy.get('main .carousel-indicators button').eq(1).should('have.class', 'active')

      // clica no carousel indicator 3
      cy.get('main .carousel-indicators button').eq(2).click()
      cy.get('main .carousel-indicators button').eq(2).should('have.class', 'active')

      // clica no carousel indicator 1
      cy.get('main .carousel-indicators button').eq(0).click()
      cy.get('main .carousel-indicators button').eq(0).should('have.class', 'active')
    })
  })

  describe('Fluxo de Compra', () => {
    it('Adiciona produto ao carrinho, aumenta quantidade e realiza compra', () => {
      // desce a tela para ver Os favoritos
      cy.scrollTo('10%')
      // espera carregar a api dos produtos
      cy.wait(1500)
      // clica no + Adicionar no primeiro produto
      cy.get('#lista-produtos .card button').eq(0).click()
      // clica no + para aumentar a quantidade do produto do carrinho
      cy.get('#itens-carrinho button').eq(1).click()
      // clica para finalizar pagamento
      cy.get('#carrinhoOffcanvas button').eq(3).click()
      // espera carregar modal e api do qr code
      cy.wait(2000)
      // fechar modal de pagamento
      cy.get('#modal-pagamento button').eq(0).click()
    })
  })

  describe('Botão categorias e troca de produtos', () => {
    it('Deve descer a tela e trocar tipo de produto em categorias', () => {
      cy.wait(2000)
      cy.get('main .cardapio-section #btn-categoria-texto').click()
      cy.get('.dropdown-menu button').eq(2).click()
    })
  })

  describe('Testa campo de busca', () => {
    it('Procura campo de busca e digita Vegetal', () => {
      cy.wait(1000)
      cy.get('main .cardapio-section #campo-busca').click()
      cy.wait(2000)
      cy.get('#campo-busca').type('Vegetal')
    })
  })

  describe('Clica no botão PEDIR NO WHATSAPP do footer', () => {
    it('Procura botão no footer e clica', () => {
      cy.get('footer button.btn a')
        .should('be.visible')
        .and('have.attr', 'href', 'https://wa.me')
        .and('have.attr', 'target', '_blank')
    })
  })
})
