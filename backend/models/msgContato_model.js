const bd = require('../connect');

async function cadastrarMensagem(nome, email, telefone, mensagem) {
    const sql = `
        INSERT INTO mensagens_contato (nome, email, telefone, mensagem)
        VALUES (?, ?, ?, ?)
    `;

    return await bd.query(sql, [nome, email, telefone, mensagem]);
}


async function listarMensagens() {
    const sql = `
        SELECT id, nome, email, telefone, mensagem, enviado_em, lida
        FROM mensagens_contato
        ORDER BY enviado_em DESC
    `;

    return await bd.query(sql);
}


async function marcarComoLida(id) {
    const sql = `
        UPDATE mensagens_contato
        SET lida = TRUE
        WHERE id = ?
    `;

    return await bd.query(sql, [id]);
}


module.exports = {
    cadastrarMensagem,
    listarMensagens,
    marcarComoLida
};
