const itemModel = require('../models/item_model');
const cursosFixos = require('../data/cursos_fixos');

async function listarCursos(req, res) {
    try {
        const cursosBanco = await itemModel.listarCursos();

        const originais = cursosFixos.map(item => ({
            ...item,
            id: `fixo-${item.id}`
        }));

        const catalogo = [
            ...originais,
            ...cursosBanco
        ];

        res.json(catalogo);

    } catch (erro) {
        console.error('Erro ao listar cursos:', erro);

        res.status(500).json({
            erro: 'Não foi possível carregar os cursos e serviços.'
        });
    }
}

module.exports = { listarCursos };
