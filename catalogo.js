export const hamburgueres = [
  {
    id: 1,
    nome: "X-Bacon Supremo",
    descricao: "Pão brioche, blend bovino 180g, cheddar, bacon crocante e maionese.",
    preco: 34.90,
    imagem: "x-bacon.jpg"
  },
  {
    id: 2,
    nome: "Smash Duplo",
    descricao: "Dois burgers de 90g prensados na chapa, duplo cheddar e picles.",
    preco: 29.90,
    imagem: "smash.jpg"
  }
];

// 2. Função pura que formata o preço (fácil de testar)
export function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// 3. Função que cria o elemento HTML de um card
export function criarCardHamburguer(burger) {
  const article = document.createElement('article');
  article.className = 'burger-card';
  article.dataset.id = burger.id; // Útil para eventos de clique e testes

  article.innerHTML = `
    <img src="${burger.imagem}" alt="${burger.nome}" class="burger-img">
    <div class="burger-info">
      <h3>${burger.nome}</h3>
      <p class="descricao">${burger.descricao}</p>
      <div class="burger-footer">
        <span class="preco">${formatarPreco(burger.preco)}</span>
        <button class="btn-pedir" data-id="${burger.id}">Adicionar</button>
      </div>
    </div>
  `;

  return article;
}

// 4. Função que renderiza a lista na tela
export function renderizarCatalogo(lista, container) {
  if (!container) return;
  
  container.innerHTML = ''; // Limpa antes de renderizar (útil para filtros)
  lista.forEach(burger => {
    const card = criarCardHamburguer(burger);
    container.appendChild(card);
  });
}

// Inicialização na página real
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('catalogo-grid');
  renderizarCatalogo(hamburgueres, grid);
});