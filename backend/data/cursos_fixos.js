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

module.exports = cursosFixos;
