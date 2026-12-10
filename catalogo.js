// seleciona o elemento do HTML
const container = document.getElementById('lista-produtos');

//função assíncrona para buscar os dados
async function carregarProdutos() {
  try {
    // faz a requisição para a API
    const resposta = await fetch('https://burguerpro-api.onrender.com/products');

    // Verifica se a requisição deu certo
    if (!resposta.ok) {
      throw new Error('Erro ao buscar dados na API');
    }

    // converte a resposta para objeto JS (JSON)
    const dados = await resposta.json();

    // chama a função que monta o html passando a lista de itens
    renderizarProdutos(dados.products);

  } catch (erro) {
    console.error('Falha', erro);
    container.innerHTML = '<p>Não foi possível carregar os itens.</p>';
  }
}

// função para modelar os dados no HTML (CARDS)

function renderizarProdutos(lista) {
  // limpa o contaner  antes de adicioner, vai servir mais tarde para catalogos
  container.innerHTML = '';

  // percorre cada item da lista usando .map() e junta tudo com .join('')
  const htmlGerado = lista.slice(0,3).map(produto => {
    return `
      <div class="card col-lg-4 col-md-9 col-sm-12 d-flex flex-row card-produto bg-light p-3 rounded-5">
        <div class="card-buy col-6 d-flex flex-column pe-3">
          <h5 class="card-titulo fw-bold">${produto.title}</h5>
          <small class="card-desc">${produto.description}</small>
          <div class="d-flex mt-auto align-items-center pt-2">
            <p class="text-success me-3 mb-0">R$ ${produto.price.toFixed(2)}</p>
            <button class="btn btn-sm rounded-pill">+ Adicionar</button>
          </div>
        </div>
        <div class="col-6">
          <img src="${produto.thumbnail}" alt="${produto.title}" class="w-100 rounded-4">
        </div>
      </div>
    `;
  }).join('');

  // injeta todo o html de umz vez dentro do container
  container.innerHTML = htmlGerado;
}

// executa a função ao carregar a página
carregarProdutos();