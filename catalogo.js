const URL_API = 'https://burguerpro-api.onrender.com/products';

// Converte o formato da API para o formato do seu código
function adaptarItem(item) {
  return {
    id: item.id,
    nome: item.title,
    descricao: item.description,
    preco: Number(item.price),
    imagem: item.thumbnail
  };
}

// Busca os dados na API
export async function buscarHamburgueres() {
  const resposta = await fetch(URL_API);
  if (!resposta.ok) throw new Error('Erro ' + resposta.status);
  const dados = await resposta.json();
  return dados.products.map(adaptarItem);
}

// 2. Função pura que formata o preço (fácil de testar)
export function formatarPreco(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

// 3. Função que cria o elemento HTML de um card
export function criarCardHamburguer(burger) {
  const article = document.createElement('article');
  article.className = 'burger-card';
  article.dataset.id = burger.id;
  
  // Útil para eventos de clique e testes

  article.innerHTML = `
    <img src="${burger.imagem}" alt="${burger.nome}" class="burger-img">
    <div class="burger-info">
      <h3>${burger.nome}</h3>
      <p class="descricao">${burger.descricao}</p>
      <div class="burger-footer">
        <span class="preco">${formatarPreco(burger.preco)}</span>
        <button class="btn btn-danger" data-id="${burger.id}">Adicionar</button>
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
document.addEventListener('DOMContentLoaded', async () => {
  const grid = document.getElementById('catalogo-grid');
  if (!grid) return;

  grid.innerHTML = '<p>Carregando...</p>';

  try {
    const lista = await buscarHamburgueres();
    renderizarCatalogo(lista, grid);
  } catch (erro) {
    console.error('Falha ao carregar a API:', erro);
    renderizarCatalogo(hamburgueresReserva, grid);
  }
});