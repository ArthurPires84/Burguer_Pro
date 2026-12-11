// seleciona o elemento do HTML
const container = document.getElementById('lista-cardapio');
const inputBusca = document.getElementById('campo-busca');
const botaoBusca = document.getElementById('button-addon');

let todosProdutos = [];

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

    // chama a função que monta o html passando a lista de itens
    renderizarCardapio(todosProdutos);

  } catch (erro) {
    console.error('Falha', erro);
    container.innerHTML = '<p>Não foi possível carregar os itens.</p>';
  }
}

// função para modelar os dados no HTML (CARDS)
function renderizarCardapio(lista) {
  // limpa o container antes de adicionar
  container.innerHTML = '';

  const itensAleatorios = [...lista]
    .sort(() => Math.random() - 0.5)
    .slice(0, 45);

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

  // se o campo estiver vazio, volta a mostrar a lista completa (sorteando 45)
  if(termo === '') {
    renderizarCardapio(todosProdutos);
    return;
  }

  // filtra procurando no título OU na descrição
  const filtrados = todosProdutos.filter(produto => {
    const titulo = produto.title.toLowerCase();
    const descricao = produto.description.toLowerCase();
    return titulo.includes(termo) || descricao.includes(termo);
  });

  renderizarCardapio(filtrados);
}

// Eventos: filtra enquanto digita e também ao clicar no botão
inputBusca.addEventListener('input', filtrarCardapio);
botaoBusca.addEventListener('click', filtrarCardapio);

// executa a função ao carregar a página
carregarCardapio();
