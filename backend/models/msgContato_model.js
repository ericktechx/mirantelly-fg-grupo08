const bd = require('../connect');

async function cadastrarMensagem(nome, email, telefone, mensagem) {
    const sql = `
        INSERT INTO mensagens_contato (nome, email, telefone, mensagem)
        VALUES (?, ?, ?, ?)
    `;

    return await bd.query(sql, [nome, email, telefone, mensagem]);
}

module.exports = {
    cadastrarMensagem
};
