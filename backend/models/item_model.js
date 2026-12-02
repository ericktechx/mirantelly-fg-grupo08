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

        const tipos = {
            curso: 'Curso',
            servico: 'Serviço'
        };

        const [tipo] = await conexao.query(
            'SELECT id FROM tipos WHERE nome = ?',
            [tipos[dados.tipo]]
        );

        const modalidades = {
            presencial: 'Presencial',
            online: 'Online',
            hibrido: 'Híbrido'
        };

        const [modalidade] = await conexao.query(
            'SELECT id FROM modalidades WHERE nome = ?',
            [modalidades[dados.modalidade]]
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

// Listar cursos e serviços cadastrados.
async function listarCursos() {
    const registros = await bd.query(`
        SELECT
            i.id,
            i.nome,
            i.descricao,
            c.nome AS categoria,

            CASE t.nome
                WHEN 'Curso' THEN 'curso'
                WHEN 'Serviço' THEN 'servico'
            END AS tipo,

            CASE m.nome
                WHEN 'Presencial' THEN 'presencial'
                WHEN 'Online' THEN 'online'
                WHEN 'Híbrido' THEN 'hibrido'
            END AS modalidade,

            i.carga_horaria AS carga,
            i.valor,
            s.nome AS status

        FROM itens_catalogo i

        INNER JOIN categorias c ON i.categoria_id = c.id
        INNER JOIN tipos t ON i.tipo_id = t.id
        INNER JOIN modalidades m ON i.modalidade_id = m.id
        INNER JOIN status s ON i.status_id = s.id

        WHERE s.nome = 'Ativo'

        ORDER BY i.id ASC
    `);

    return registros.map(item => ({
        ...item,
        id: String(item.id),
        carga: item.carga == null ? null : Number(item.carga),
        valor: item.valor == null ? null : Number(item.valor)
    }));
}

module.exports = { cadastrarCurso, listarCursos };
