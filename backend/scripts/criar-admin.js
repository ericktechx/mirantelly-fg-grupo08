const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '../../.env')
});

const readline = require('readline/promises');
const bcrypt = require('bcrypt');

const usuarioModel = require('../models/usuario_model');
const bd = require('../connect');

const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function criarAdmin() {
    try {
        console.log('\n=== Cadastro do administrador ===\n');

        const username = (
            await terminal.question('Usuário: ')
        ).trim();

        const password = await terminal.question('Senha: ');

        if (!username || !password) {
            throw new Error('Preencha todos os campos.');
        }

        if (password.length < 12) {
            throw new Error('A senha deve possuir pelo menos 12 caracteres.');
        }

        const existente = await usuarioModel.buscarPorUsername(username);

        if (existente) {
            throw new Error('Este usuário já está cadastrado.');
        }

        const senhaHash = await bcrypt.hash(password, 12);

        await usuarioModel.criar(username, senhaHash);

        console.log('\nAdministrador cadastrado com sucesso!');

    } finally {
        terminal.close();
        await bd.end();
    }
}

criarAdmin().catch((erro) => {
    console.error('\nErro:', erro.message);
    process.exitCode = 1;
});
