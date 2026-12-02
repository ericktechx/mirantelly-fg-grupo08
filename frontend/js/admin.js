const formulario = document.getElementById('admin-form');

formulario.addEventListener('submit', async (event) => {
    event.preventDefault();

    const dados = new URLSearchParams(new FormData(formulario));

    try {
        const resposta = await fetch(formulario.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: dados
        });

        const resultado = await resposta.json().catch(() => ({}));

        if (!resposta.ok) {
            throw new Error(
                resultado.mensagem ||
                resultado.message ||
                resultado.erro ||
                'Não foi possível cadastrar o curso ou serviço.'
            );
        }

        alert('Curso ou serviço cadastrado com sucesso!');

        formulario.reset();

    } catch (erro) {
        alert(erro.message || 'Erro ao cadastrar. Tente novamente.');
    }
});
