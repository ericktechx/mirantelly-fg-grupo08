const formulario = document.getElementById('form-contato');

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

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(resultado.mensagem || 'Erro ao enviar mensagem.');
        }

        alert('Sua mensagem foi enviada com sucesso!');

        formulario.reset();

    } catch (erro) {
        alert(erro.message || 'Não foi possível enviar sua mensagem. Tente novamente.');
    }
});
