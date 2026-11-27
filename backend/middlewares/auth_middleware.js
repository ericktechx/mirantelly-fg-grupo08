function exigirAutenticacao(req, res, next) {
    res.set('Cache-Control', 'no-store');

    if (!req.session.usuario) {
        return res.redirect('/login');
    }

    next();
}

module.exports = exigirAutenticacao;
