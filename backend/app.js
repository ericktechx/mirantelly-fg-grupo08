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
const itemModel = require('./models/item_model');
const contatoRoutes = require('./routes/contato_routes');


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

// Cursos e serviços originais do catálogo.
const cursosFixos = [
        {
            id: 1,
            nome: 'Informática Básica',
            tipo: 'curso',
            categoria: 'Informática',
            descricao: 'Aprenda o essencial para usar o computador.',
            carga: 40,
            valor: 250.00,
            modalidade: 'presencial',
            status: 'Ativo',
            imagem: '/assets/img/informatica_curso.webp'
        },
        {
            id: 2,
            nome: 'Excel Avançado',
            tipo: 'curso',
            categoria: 'Informática',
            descricao: 'Domine planilhas e ferramentas do Excel.',
            carga: 30,
            valor: 100.00,
            modalidade: 'online',
            status: 'Ativo',
            imagem: '/assets/img/excel_curso.webp'
        },
        {
            id: 3,
            nome: 'Capacitação Administrativa',
            tipo: 'servico',
            categoria: 'Administração',
            descricao: 'Desenvolva suas habilidades de gestão e organização.',
            carga: 80,
            valor: 335.00,
            modalidade: 'hibrido',
            status: 'Ativo',
            imagem: '/assets/img/capacidade_adm_curso.webp'
        },
        {
            id: 4,
            nome: 'Desenvolvimento de Equipes',
            tipo: 'servico',
            categoria: 'Desenvolvimento de Equipes',
            descricao: 'Fortaleça o trabalho em equipe e a liderança.',
            carga: 25,
            valor: 50.00,
            modalidade: 'presencial',
            status: 'Ativo',
            imagem: '/assets/img/desenv_equipes_curso.webp'
        },
        {
            id: 5,
            nome: 'Consultoria Empresarial',
            tipo: 'servico',
            categoria: 'Consultoria Empresarial',
            descricao: 'Melhore a gestão do seu negócio.',
            carga: 120,
            valor: 500.00,
            modalidade: 'hibrido',
            status: 'Ativo',
            imagem: '/assets/img/consultoria_curso.webp'
        },
        {
            id: 6,
            nome: 'Marketing Digital',
            tipo: 'curso',
            categoria: 'Marketing',
            descricao: 'Aprenda a divulgar seu negócio na internet.',
            carga: 100,
            valor: 450.00,
            modalidade: 'hibrido',
            status: 'Ativo',
            imagem: '/assets/img/marketing_curso.webp'
        }
];

// API de consulta de cursos e serviços.
app.get('/api/cursos', async (req, res) => {
    try {
        const cursosBanco = await itemModel.listarCursos();

        const originais = cursosFixos.map(item => ({
            ...item,
            id: `fixo-${item.id}`
        }));

        const catalogo = [
            ...originais,
            ...cursosBanco
        ];

        res.json(catalogo);

    } catch (erro) {
        console.error('Erro ao listar cursos:', erro);

        res.status(500).json({
            erro: 'Não foi possível carregar os cursos e serviços.'
        });
    }
});

// Rotas de autenticação e de páginas
app.use(authRoutes);
app.use('/', pageRoutes);
app.use('/', adminRoutes);
app.use('/', contatoRoutes);


// Tratamento de erros.
app.use((erro, req, res, next) => {
    console.error(erro);
    res.status(500).send('Erro interno do servidor.');
});


module.exports = app;
