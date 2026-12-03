const mensagemContato = require('../models/msgContato_model');

async function enviarMensagem(req, res) {
    try {
        const { nome, email, telefone, mensagem } = req.body;

        if (!nome?.trim() || !email?.trim() || !mensagem?.trim()) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos obrigatórios.'
            });
        }

        if (nome.length > 100 || email.length > 150 || telefone?.length > 20) {
            return res.status(400).json({
                mensagem: 'Um ou mais campos ultrapassaram o limite permitido.'
            });
        }

        await mensagemContato.cadastrarMensagem(
            nome.trim(),
            email.trim(),
            telefone?.trim() || null,
            mensagem.trim()
        );

        return res.status(201).json({
            mensagem: 'Mensagem enviada com sucesso!'
        });

    } catch (erro) {
        console.error('Erro ao enviar mensagem:', erro);

        return res.status(500).json({
            mensagem: 'Erro interno ao enviar mensagem.'
        });
    }
}


async function listarMensagens(req, res) {
    try {
        const mensagens = await mensagemContato.listarMensagens();

        return res.status(200).json(mensagens);

    } catch (erro) {
        console.error('Erro ao listar mensagens:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao buscar mensagens.'
        });
    }
}


async function marcarComoLida(req, res) {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                mensagem: 'Identificador inválido.'
            });
        }

        await mensagemContato.marcarComoLida(id);

        return res.status(200).json({
            mensagem: 'Mensagem marcada como lida.'
        });

    } catch (erro) {
        console.error('Erro ao atualizar mensagem:', erro);

        return res.status(500).json({
            mensagem: 'Erro ao atualizar mensagem.'
        });
    }
}


module.exports = {
    enviarMensagem,
    listarMensagens,
    marcarComoLida
};
