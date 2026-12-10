/**
 * @jest-environment jsdom
 */
import { criarCardHamburguer, renderizarCatalogo, formatarPreco } from './catalogo.js';

describe('Catálogo de Hambúrgueres', () => {
  const mockLista = [
    { id: 1, nome: 'X-Salada', descricao: 'Clássico', preco: 25.0, imagem: 'salada.jpg' },
    { id: 2, nome: 'X-Tudo', descricao: 'Completo', preco: 38.5, imagem: 'tudo.jpg' }
  ];

  test('deve formatar o preço para o padrão brasileiro', () => {
    // O espaço entre R$ e o número no toLocaleString costuma ser um non-breaking space (\u00A0)
    expect(formatarPreco(25)).toMatch(/R\$\s25,00/);
  });

  test('deve criar a estrutura HTML correta para um card', () => {
    const card = criarCardHamburguer(mockLista[0]);
    
    expect(card.tagName).toBe('ARTICLE');
    expect(card.querySelector('h3').textContent).toBe('X-Salada');
    expect(card.querySelector('.btn-pedir').dataset.id).toBe('1');
  });

  test('deve renderizar todos os hambúrgueres dentro do container', () => {
    // Simula a section no DOM virtual do Jest
    document.body.innerHTML = '<div id="catalogo-grid"></div>';
    const container = document.getElementById('catalogo-grid');

    renderizarCatalogo(mockLista, container);

    const cardsRenderizados = container.querySelectorAll('.burger-card');
    expect(cardsRenderizados.length).toBe(2);
    expect(cardsRenderizados[1].querySelector('h3').textContent).toBe('X-Tudo');
  });
});
