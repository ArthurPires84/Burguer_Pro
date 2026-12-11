// seleciona o elemento do HTML
const container = document.getElementById('lista-cardapio');
const inputBusca = document.getElementById('campo-busca');
const botaoBusca = document.getElementById('button-addon');
const btnCategoriaTexto = document.getElementById('btn-categoria-texto');
const listaCategorias = document.getElementById('lista-categorias'); // NOVO

let todosProdutos = [];
let categoriaSelecionada = 'Todas'; // NOVO

// função auxiliar para deixar apenas a primeira letra maiúscula
function primeiraLetraMaiuscula(texto) {
  if (!texto) return '';
  return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
}

// função assíncrona para buscar os dados
async function carregarCardapio() {
  try {
    // faz a requisição para a API
    const resposta = await fetch('https://burguerpro-api.onrender.com/products');

    // Verifica se a requisição deu certo
    if (!resposta.ok) {
      throw new Error('Erro ao buscar dados na API');
    }

    // converte a resposta para objeto JS (JSON)
    const dados = await resposta.json();

    // salva a lista completa na memória e expõe para o script.js
    todosProdutos = dados.products;
    window.produtosCardapio = todosProdutos;

    // preenche o dropdown de categorias com os dados da API (NOVO)
    gerarCategorias(todosProdutos);

    // chama a função que monta o html passando a lista de itens
    renderizarCardapio(todosProdutos);

  } catch (erro) {
    console.error('Falha', erro);
    container.innerHTML = '<p>Não foi possível carregar os itens.</p>';
  }
}

// monta a lista de categorias no dropdown a partir da API
function gerarCategorias(produtos) {
  const categoriasUnicas = ['Todas', ...new Set(produtos.map(p => p.category).filter(Boolean))];
  listaCategorias.innerHTML = '';

  categoriasUnicas.forEach(cat => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dropdown-item';
    btn.textContent = primeiraLetraMaiuscula(cat);

    btn.addEventListener('click', () => {
      categoriaSelecionada = cat;
      btnCategoriaTexto.textContent = cat === 'Todas' ? 'Escolha uma categoria' : primeiraLetraMaiuscula(cat);
      filtrarCardapio();
    });

    li.appendChild(btn);
    listaCategorias.appendChild(li);
  });
}

// função para modelar os dados no HTML (CARDS)
function renderizarCardapio(lista) {
  // limpa o contaner antes de adicioner, vai servir mais tarde para catalogos
  container.innerHTML = '';

  if (lista.length === 0) {
    container.innerHTML = '<p class="text-muted">Nenhum item encontrado.</p>';
    return;
  }

  const itensAleatorios = [...lista]
    .sort(() => Math.random() - 0.5)
    .slice(0, 15);

  // percorre cada item da lista usando .map() e junta tudo com .join('')
  const htmlGerado = itensAleatorios.map(produto => {
    return `
      <div class="card d-flex flex-row card-produto bg-light border-0 shadow-sm p-3 rounded-4 align-items-center justify-content-between">
        <div class="card-buy d-flex flex-column justify-content-between pe-3 flex-grow-1">
          <div>
            <h5 class="card-titulo fw-bold mb-1">${produto.title}</h5>
            <small class="card-desc d-block mb-2">${produto.description}</small>
          </div>
          <div class="d-flex flex-wrap align-items-center gap-2 mt-auto pt-1">
            <p class="preco fw-bold mb-0">R$ ${produto.price.toFixed(2).replace('.',',')}</p>
            <button onclick="adicionarAoCarrinho('${produto.id}')" class="btn btn-sm rounded-pill px-3">+ Adicionar</button>
          </div>
        </div>
        <div class="card-img-box flex-shrink-0">
          <img src="${produto.thumbnail}" alt="${produto.title}" class="w-100 rounded-4">
        </div>
      </div>
    `;
  }).join('');

  // injeta todo o html de uma vez dentro do container
  container.innerHTML = htmlGerado;
}

// função para filtrar os produtos
function filtrarCardapio() {
  const termo = inputBusca.value.toLowerCase().trim();

  // filtra procurando pela categoria selecionada E pelo título/descrição
  const filtrados = todosProdutos.filter(produto => {
    const titulo = produto.title.toLowerCase();
    const descricao = produto.description.toLowerCase();
    const categoria = (produto.category || '').toLowerCase();

    const bateCategoria = categoriaSelecionada === 'Todas' || categoria === categoriaSelecionada.toLowerCase();
    const bateBusca = termo === '' || titulo.includes(termo) || descricao.includes(termo);

    return bateCategoria && bateBusca;
  });

  renderizarCardapio(filtrados);
}

// Eventos: filtra enquanto digita e também ao clicar no botão
inputBusca.addEventListener('input', filtrarCardapio);
botaoBusca.addEventListener('click', filtrarCardapio);

// executa a função ao carregar a página
carregarCardapio();
