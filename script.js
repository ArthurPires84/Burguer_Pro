let carrinho = [];

// 1. Adiciona o lanche ao carrinho e abre a gaveta lateral
function adicionarAoCarrinho(idProduto) {
    // Busca o produto nas listas carregadas pelo cardapio.js e favoritos.js
    const listaGeral = [...(window.produtosCardapio || []), ...(window.produtosFavoritos || [])];
    const produto = listaGeral.find(p => String(p.id) === String(idProduto));

    if (!produto) {
        console.warn('Produto não encontrado. Verifique se window.produtosCardapio/produtosFavoritos foi definido.');
        return;
    }

    // Verifica se o lanche já está no carrinho para apenas somar +1
    const itemExistente = carrinho.find(item => String(item.id) === String(idProduto));

    if (itemExistente) {
        itemExistente.quantidade += 1;
    } else {
        carrinho.push({
            id: produto.id,
            title: produto.title,
            price: produto.price,
            thumbnail: produto.thumbnail,
            quantidade: 1
        });
    }

    atualizarInterfaceCarrinho();

    // Abre a gaveta lateral (Offcanvas do Bootstrap) automaticamente
    const elementoGaveta = document.getElementById('carrinhoOffcanvas');
    if (elementoGaveta) {
        const gavetaBootstrap = bootstrap.Offcanvas.getOrCreateInstance(elementoGaveta);
        gavetaBootstrap.show();
    }
}

// 2. Desenha os itens dentro da gaveta e atualiza o valor total
function atualizarInterfaceCarrinho() {
    const containerItens = document.getElementById('itens-carrinho');
    const elementoTotal = document.getElementById('valor-total');
    const contadorBadge = document.getElementById('contador-carrinho');

    if (!containerItens || !elementoTotal) return;

    containerItens.innerHTML = '';
    let valorTotal = 0;
    let quantidadeTotal = 0;

    if (carrinho.length === 0) {
        containerItens.innerHTML = '<p class="text-muted text-center mt-5">Seu carrinho está vazio.</p>';
        elementoTotal.innerText = '0,00';
        if (contadorBadge) contadorBadge.innerText = '0';
        return;
    }

    carrinho.forEach(item => {
        valorTotal += item.price * item.quantidade;
        quantidadeTotal += item.quantidade;

        containerItens.innerHTML += `
            <div class="d-flex align-items-center justify-content-between border-bottom pb-3 mb-3 gap-2">
                <div class="d-flex align-items-center flex-grow-1 overflow-hidden gap-2">
                    <img src="${item.thumbnail}" alt="${item.title}" class="rounded-3 flex-shrink-0" style="width: 50px; height: 50px; object-fit: cover;">
                    <div>
                        <h6 class="mb-0 fw-bold text-truncate">${item.title}</h6>
                        <small class="text-muted">${item.quantidade}x R$ ${item.price.toFixed(2).replace('.', ',')}</small>
                    </div>
                </div>
                <div class="d-flex align-items-center flex-shrink-0 gap-1">
                    <button onclick="alterarQuantidade('${item.id}', -1)" class="btn btn-sm btn-outline-secondary rounded-circle px-2 py-0">-</button>
                    <span class="fw-semibold px-1">${item.quantidade}</span>
                    <button onclick="alterarQuantidade('${item.id}', 1)" class="btn btn-sm btn-outline-secondary rounded-circle px-2 py-0">+</button>
                </div>
            </div>
        `;
    });

    elementoTotal.innerText = valorTotal.toFixed(2).replace('.', ',');
    if (contadorBadge) contadorBadge.innerText = quantidadeTotal;
}

// 3. Aumenta ou diminui a quantidade (e remove se chegar a 0)
function alterarQuantidade(idProduto, delta) {
    const item = carrinho.find(i => String(i.id) === String(idProduto));
    if (!item) return;

    item.quantidade += delta;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(i => String(i.id) !== String(idProduto));
    }

    atualizarInterfaceCarrinho();
}

// 4. Monta o resumo do pedido e abre o WhatsApp ao clicar em "Enviar Pedido"
document.addEventListener('DOMContentLoaded', () => {
    const btnWhatsapp = document.getElementById('btn-finalizar-whatsapp');
    
    if (btnWhatsapp) {
        btnWhatsapp.addEventListener('click', () => {
            if (carrinho.length === 0) {
                alert('Adicione pelo menos um lanche ao carrinho!');
                return;
            }

            let mensagem = 'Olá, Burguer Pro! Gostaria de fazer o seguinte pedido:\n\n';
            let total = 0;

            carrinho.forEach(item => {
                const subtotal = item.price * item.quantidade;
                total += subtotal;
                mensagem += `• ${item.quantidade}x ${item.title} - R$ ${subtotal.toFixed(2).replace('.', ',')}\n`;
            });

            mensagem += `\n*Total: R$ ${total.toFixed(2).replace('.', ',')}*`;

            // Substitua pelo número real da lanchonete (55 + DDD + Número)
            const telefone = '5551999999999'; 
            const url = `https://wa.me/{telefone}?text=${encodeURIComponent(mensagem)}`;
            window.open(url, '_blank');
        });
    }
});
