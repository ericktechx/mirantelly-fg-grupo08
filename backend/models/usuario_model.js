const bd = require('../connect');

// Busca um usuário pelo username.
async function buscarPorUsername(username) {
    const resultado = await bd.query(
        `SELECT id, username, senha_hash, ativo
         FROM usuarios
         WHERE username = ?
         LIMIT 1`,
        [username]
    );

    return resultado[0] || null;
}

// Cadastra um novo usuário.
async function criar(username, senhaHash) {
    const resultado = await bd.query(
        `INSERT INTO usuarios (username, senha_hash)
         VALUES (?, ?)`,
        [username, senhaHash]
    );

    return resultado.insertId;
}

module.exports = {
    buscarPorUsername,
    criar
};
