const bd = require('../connect');

// Cadastrar curso.
async function cadastrarCurso(dados) {
    const conexao = await bd.getConnection();

    try {
        await conexao.beginTransaction();

        // Buscar IDs das tabelas auxiliares.
        const [categoria] = await conexao.query(
            'SELECT id FROM categorias WHERE nome = ?',
            [dados.categoria]
        );

        const [tipo] = await conexao.query(
            'SELECT id FROM tipos WHERE nome = ?',
            ['Curso']
        );

        const [modalidade] = await conexao.query(
            'SELECT id FROM modalidades WHERE nome = ?',
            [dados.modalidade]
        );

        const [status] = await conexao.query(
            'SELECT id FROM status WHERE nome = ?',
            [dados.status]
        );

        if (!categoria || !tipo || !modalidade || !status) {
            throw new Error('Categoria, tipo, modalidade ou status inválido.');
        }

        // Inserir curso.
        await conexao.query(
            `INSERT INTO itens_catalogo
            (nome, descricao, categoria_id, tipo_id, modalidade_id,
             status_id, usuario_id, carga_horaria, valor)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                dados.nome,
                dados.descricao,
                categoria.id,
                tipo.id,
                modalidade.id,
                status.id,
                dados.usuario_id,
                dados.carga,
                dados.valor
            ]
        );

        await conexao.commit();

        return true;

    } catch (erro) {
        await conexao.rollback();
        throw erro;

    } finally {
        conexao.release();
    }
}

module.exports = { cadastrarCurso };
