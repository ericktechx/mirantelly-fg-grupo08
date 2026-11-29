// Importações
const express = require('express');
const session = require('express-session');
const path = require('path');

require('dotenv').config({
    path: path.resolve(__dirname, '..', '.env')
});

const authRoutes = require('./routes/auth_routes');
const exigirAutenticacao = require('./middlewares/auth_middleware');

const app = express();

const frontend = path.resolve(__dirname, '..', 'frontend');


// Configurações do Express.
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Arquivos estáticos do front-end, para quando rodar "server.js", arquivos/links/img funcionarem
app.use('/css', express.static(path.join(frontend, 'css')));
app.use('/js', express.static(path.join(frontend, 'js')));
app.use('/assets', express.static(path.join(frontend, 'assets')));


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


// Página privada de login.
app.get('/login', (req, res) => {
    res.sendFile(path.join(frontend, 'pages', 'private', 'login.html'));
});

// Página administrativa protegida.
app.get('/admin.html', exigirAutenticacao, (req, res) => {
    res.sendFile(path.join(frontend, 'pages', 'private', 'admin.html'));
});


// Rotas de autenticação.
app.use(authRoutes);


// Rota inicial. Logar para acessar painel admin
app.get('/', (req, res) => {
    res.redirect('/login');
});


// Tratamento de erros.
app.use((erro, req, res, next) => {
    console.error(erro);
    res.status(500).send('Erro interno do servidor.');
});


module.exports = app;
