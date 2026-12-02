const listaMensagens = document.getElementById('lista-mensagens');
const mensagensStatus = document.getElementById('mensagens-status');
const botaoAtualizar = document.getElementById('atualizar-mensagens');

function formatarData(data) {
    if (!data) return 'Data não disponível';

    const dataConvertida = new Date(data);

    if (Number.isNaN(dataConvertida.getTime())) {
        return String(data);
    }

    return dataConvertida.toLocaleString('pt-BR');
}

function mensagemEstaLida(valor) {
    return valor === true || valor === 1 || valor === '1';
}

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;

    return elemento;
}

function criarCartao(mensagem) {
    const lida = mensagemEstaLida(mensagem.lida);
    const cartao = criarElemento('article', 'mensagem-card');

    if (!lida) cartao.classList.add('mensagem-card--nao-lida');

    const cabecalho = criarElemento('div', 'mensagem_cabecalho');
    cabecalho.appendChild(criarElemento('h2', '', `#${mensagem.id} - ${mensagem.nome}`));

    const status = criarElemento(
        'span',
        lida ? 'mensagem_status' : 'mensagem_status mensagem_status--nao-lida',
        lida ? 'Lida' : 'Não lida'
    );

    cabecalho.appendChild(status);
    cartao.appendChild(cabecalho);

    const dados = criarElemento('div', 'mensagem_dados');

    const email = criarElemento('a', '', mensagem.email);
    email.href = `mailto:${mensagem.email}`;
    dados.appendChild(email);

    dados.appendChild(criarElemento('span', '', mensagem.telefone || 'Telefone não informado'));
    dados.appendChild(criarElemento('span', '', formatarData(mensagem.enviado_em)));

    cartao.appendChild(dados);
    cartao.appendChild(criarElemento('p', 'mensagem_conteudo', mensagem.mensagem));

    if (!lida) {
        const botao = criarElemento('button', 'mensagem_botao', 'Marcar como lida');
        botao.type = 'button';
        botao.addEventListener('click', () => marcarComoLida(mensagem.id, cartao, status, botao));
        cartao.appendChild(botao);
    }

    return cartao;
}

async function carregarMensagens() {
    mensagensStatus.textContent = 'Carregando mensagens...';
    listaMensagens.replaceChildren();
    botaoAtualizar.disabled = true;

    try {
        const resposta = await fetch('/api/admin/mensagens', {
            headers: { 'Accept': 'application/json' }
        });

        if (resposta.redirected) {
            window.location.href = '/login';
            return;
        }

        if (!resposta.ok) {
            throw new Error('Não foi possível buscar as mensagens.');
        }

        const mensagens = await resposta.json();

        if (!Array.isArray(mensagens) || mensagens.length === 0) {
            mensagensStatus.textContent = 'Nenhuma mensagem recebida até o momento.';
            return;
        }

        mensagensStatus.textContent = `${mensagens.length} mensagem(ns) recebida(s).`;

        mensagens.forEach((mensagem) => {
            listaMensagens.appendChild(criarCartao(mensagem));
        });

    } catch (erro) {
        console.error('Erro ao carregar mensagens:', erro);
        mensagensStatus.textContent = 'Erro ao carregar as mensagens. Tente novamente.';

    } finally {
        botaoAtualizar.disabled = false;
    }
}

async function marcarComoLida(id, cartao, status, botao) {
    botao.disabled = true;

    try {
        const resposta = await fetch(`/api/admin/mensagens/${encodeURIComponent(id)}/lida`, {
            method: 'PATCH',
            headers: { 'Accept': 'application/json' }
        });

        if (resposta.redirected) {
            window.location.href = '/login';
            return;
        }

        if (!resposta.ok) {
            throw new Error('Não foi possível atualizar a mensagem.');
        }

        cartao.classList.remove('mensagem-card--nao-lida');
        status.className = 'mensagem_status';
        status.textContent = 'Lida';
        botao.remove();

    } catch (erro) {
        console.error('Erro ao marcar mensagem como lida:', erro);
        mensagensStatus.textContent = 'Não foi possível marcar a mensagem como lida.';
        botao.disabled = false;
    }
}

botaoAtualizar.addEventListener('click', carregarMensagens);
carregarMensagens();
