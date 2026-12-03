const itemModel = require('../models/item_model');

// Cadastrar curso.
async function cadastrarCurso(req, res) {
    try {
        const {
            nome,
            tipo,
            categoria,
            descricao,
            carga,
            modalidade,
            valor,
            status
        } = req.body;

        // Validar campos obrigatórios.
        if (!nome?.trim() || !tipo || !categoria || !descricao || !modalidade || !status) {
            return res.status(400).json({
                erro: 'Preencha todos os campos obrigatórios.'
            });
        }

        // Validar tipo do cadastro
        if (!['curso', 'servico'].includes(tipo)) {
            return res.status(400).json({
                erro: 'Tipo inválido.'
            })
        }

        // Validar categorias permitidas.
        const categoriasPermitidas = [
            'Informática',
            'Administração',
            'Gestão',
            'Marketing',
            'Desenvolvimento de Equipes',
            'Consultoria Empresarial'
        ];

        if (!categoriasPermitidas.includes(categoria)) {
            return res.status(400).json({
                erro: 'Categoria inválida.'
            });
        }

        // Preparar dados para o model.
        const dados = {
            nome: nome.trim(),
            tipo,
            categoria,
            descricao: descricao.trim(),
            carga: carga ? Number(carga) : null,
            modalidade,
            valor: valor ? Number(valor) : null,
            status,
            usuario_id: req.session.usuario.id
        };

        // Validar valores numéricos.
        if (
            (dados.carga !== null && (!Number.isInteger(dados.carga) || dados.carga < 1)) ||
            (dados.valor !== null && (!Number.isFinite(dados.valor) || dados.valor < 0))
        ) {
            return res.status(400).json({
                erro: 'Carga horária ou valor inválido.'
            });
        }

        await itemModel.cadastrarCurso(dados);

        res.status(201).json({
            mensagem: 'Curso cadastrado com sucesso!'
        });

    } catch (erro) {
        console.error('Erro ao cadastrar curso:', erro);

        res.status(500).json({
            erro: 'Não foi possível cadastrar o curso.'
        });
    }
}

module.exports = { cadastrarCurso };
