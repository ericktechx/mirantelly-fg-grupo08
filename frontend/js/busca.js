const categoria = document.querySelector('#categoria');
const busca = document.querySelector('#busca');
const resultados = document.querySelector('#resultados');
const vazio = document.querySelector('#sem-resultados');
const statusBusca = document.querySelector('#busca-status');
const modelo = document.querySelector('#modelo-card');
const dialog = document.querySelector('#detalhes');
const imagemPadrao = '/assets/img/padrao_curso.webp';

const endpoint = '/api/cursos';
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const modalidades = { presencial: 'Presencial', online: 'Online', hibrido: 'Híbrido' };

let cursos = [];
let carregado = false;
let carregando = false;

const normalizar = valor => String(valor ?? '').normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const rotuloTipo = tipo => tipo === 'curso' ? 'Curso' : 'Serviço';

function abrirDetalhes(item) {

    // Imagem do modal de detalhes
    const imagem = dialog.querySelector('.detalhes_imagem');
    imagem.src = item.imagem || imagemPadrao;

    const dados = {
        nome: item.nome,
        tipo: rotuloTipo(item.tipo),
        categoria: item.categoria || 'Não informada',
        descricao: item.descricao,
        carga: item.carga == null ? 'Não informada' : `${item.carga} horas`,
        valor: item.valor == null ? 'Sob consulta' : moeda.format(item.valor),
        modalidade: modalidades[item.modalidade] || 'Não informada'
    };

    Object.entries(dados).forEach(([campo, valor]) => {
        document.querySelector(`#detalhes-${campo}`).textContent = valor;
    });

    dialog.showModal();
}

function criarCard(item) {
    const card = modelo.content.firstElementChild.cloneNode(true);
    card.classList.add(`card--${item.tipo}`);
    card.dataset.categoria = item.tipo;
    card.dataset.id = item.id;

    // Imagem específica ou imagem padrão
    const imagem = card.querySelector('.card_imagem');
    imagem.src = item.imagem || imagemPadrao;

    card.querySelector('h2').textContent = item.nome;
    card.querySelector('.card_etiqueta').textContent = rotuloTipo(item.tipo);
    card.querySelector('p').textContent = item.descricao;

    const botao = card.querySelector('.card_botao');
    botao.setAttribute('aria-label', `Ver mais sobre ${item.nome}`);
    botao.addEventListener('click', () => abrirDetalhes(item));

    return card;
}

function filtrar() {
    const termo = normalizar(busca.value);
    const tipo = categoria.value;
    const filtrados = cursos.filter(item =>
        (!tipo || item.tipo === tipo) &&
        normalizar(`${item.nome} ${item.categoria ?? ''} ${item.descricao}`).includes(termo)
    );

    resultados.querySelectorAll('.card').forEach(card => card.remove());
    resultados.append(...filtrados.map(criarCard));
    vazio.hidden = !carregado || filtrados.length > 0;
}

async function carregarCursos() {
    if (carregando) return;
    carregando = true;

    try {
        const resposta = await fetch(endpoint, { cache: 'no-store' });
        if (!resposta.ok) throw new Error('Falha na consulta');

        const dados = await resposta.json();
        const ativos = dados.filter(item =>
            item.status === 'Ativo' && ['curso', 'servico'].includes(item.tipo)
        );
        const mudou = !carregado || JSON.stringify(cursos) !== JSON.stringify(ativos);

        cursos = ativos;
        carregado = true;
        statusBusca.hidden = true;
        if (mudou) filtrar();
    } catch {
        statusBusca.textContent = carregado
            ? 'Não foi possível atualizar o catálogo.'
            : 'Não foi possível carregar os cursos e serviços.';
        statusBusca.hidden = false;
    } finally {
        carregando = false;
    }
}

categoria.addEventListener('change', filtrar);
busca.addEventListener('input', filtrar);
document.querySelector('#form-busca').addEventListener('submit', evento => evento.preventDefault());

carregarCursos();

window.addEventListener('focus', carregarCursos);

setInterval(() => {
    if (!document.hidden) carregarCursos();
}, 30000);

async function fecharDetalhes(evento) {
    evento.preventDefault();

    if (!dialog.open || dialog.classList.contains('fechando')) {
        return;
    }

    dialog.classList.add('fechando');

    const animacao = dialog.getAnimations?.().find(
        item => item.animationName === 'modalSaida'
    );

    if (animacao) {
        await animacao.finished.catch(() => {});
    }

    dialog.close();
    dialog.classList.remove('fechando');
}

dialog.querySelector('form[method="dialog"]')
    .addEventListener('submit', fecharDetalhes);

dialog.addEventListener('cancel', fecharDetalhes);