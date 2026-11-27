const bcrypt = require('bcrypt');
const usuarioModel = require('../models/usuario_model');

// Realiza a autenticação do administrador.
async function login(req, res, next) {
    try {
        const { username, password } = req.body;

        if (
            typeof username !== 'string' || typeof password !== 'string' ||
            !username.trim() || !password
        ) {
            return res.redirect('/login?erro=1');
        }

        const usuario = await usuarioModel.buscarPorUsername(
            username.trim()
        );

        if (!usuario || !usuario.ativo) {
            return res.redirect('/login?erro=1');
        }

        const senhaValida = await bcrypt.compare(
            password,
            usuario.senha_hash
        );

        if (!senhaValida) {
            return res.redirect('/login?erro=1');
        }

        req.session.regenerate((erro) => {
            if (erro) return next(erro);

            req.session.usuario = {
                id: usuario.id,
                username: usuario.username
            };

            req.session.save((erro) => {
                if (erro) return next(erro);

                res.redirect('/admin.html');
            });
        });

    } catch (erro) {
        next(erro);
    }
}

// Encerra a sessão do administrador.
function logout(req, res, next) {
    req.session.destroy((erro) => {
        if (erro) return next(erro);

        res.clearCookie('connect.sid');
        res.redirect('/login');
    });
}

module.exports = {
    login,
    logout
};
