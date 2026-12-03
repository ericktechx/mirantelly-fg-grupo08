// Obtém elementos da pagina
const formulario = document.getElementById('form-contato');
const telefone = document.getElementById('telefone');

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const botao = formulario.querySelector('button[type="submit"]');

    if (botao.disabled) return;

    botao.disabled = true;

    const dados = new URLSearchParams(new FormData(formulario));

    try {
        const resposta = await fetch(formulario.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: dados
        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao enviar mensagem.');
        }

        alert('Sua mensagem foi enviada com sucesso!');

        formulario.reset();

    } catch (erro) {
        alert(erro.message || 'Não foi possível enviar sua mensagem. Tente novamente.');
    } finally {
        botao.disabled = false;
    }
});

// Apresenta o campo telefone do seguinte formato "(11) 98765-4321"
telefone.addEventListener('input', () => {
    const numeros = telefone.value.replace(/\D/g, '').slice(0, 11);

    if (numeros.length > 7) {
        telefone.value = `(${numeros.slice(0, 2)}) ${numeros.slice(2, 7)}-${numeros.slice(7)}`;
    } else if (numeros.length > 2) {
        telefone.value = `(${numeros.slice(0, 2)}) ${numeros.slice(2)}`;
    } else if (numeros.length === 2) {
        telefone.value = `(${numeros}) `;
    } else if (numeros.length === 1) {
        telefone.value = `(${numeros}`;
    } else {
        telefone.value = '';
    }
});
