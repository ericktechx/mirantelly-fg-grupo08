// Importações
const express = require('express');
const app = express();
const session = require('express-session');
const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '..', '.env')
});

const frontend = path.resolve(__dirname, '..', 'frontend');

// Rotas
const authRoutes = require('./routes/auth_routes');
const pageRoutes = require('./routes/page_routes');
const adminRoutes = require('./routes/admin_routes');
const contatoRoutes = require('./routes/contato_routes');
const catalogoRoutes = require('./routes/catalogo_routes');


// Configurações do Express.
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


// Arquivos estáticos do front-end, para quando rodar "server.js", arquivos/links/img funcionarem
app.use('/css', express.static(path.join(frontend, 'css')));
app.use('/js', express.static(path.join(frontend, 'js')));
app.use('/assets', express.static(path.join(frontend, 'assets')));
app.use('/public', express.static(path.join(frontend, 'pages/public')));


// Configuração de sessões.
if (!process.env.SESSION_SECRET) {
    throw new Error('SESSION_SECRET não configurado no .env');
}

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
        maxAge: 1000 * 60 * 60 * 2
    }
}));


// Rotas de autenticação e de páginas
app.use(authRoutes);
app.use('/', pageRoutes);
app.use('/', adminRoutes);
app.use('/', contatoRoutes);
app.use('/api/cursos', catalogoRoutes);


// Tratamento de erros.
app.use((erro, req, res, next) => {
    console.error(erro);
    res.status(500).send('Erro interno do servidor.');
});


module.exports = app;
