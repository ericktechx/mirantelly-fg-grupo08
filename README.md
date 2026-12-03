# Mirantelly

Aplicação web para apresentação e administração de um catálogo de cursos e serviços da Mirantelly. O projeto reúne páginas institucionais, busca e filtragem do catálogo, formulário de contato e uma área administrativa protegida por autenticação.

O servidor Express disponibiliza o frontend e expõe as rotas da aplicação. Os dados dinâmicos são persistidos em MariaDB, enquanto o catálogo também inclui os cursos e serviços iniciais definidos em código.

[Visualizar capturas de tela e demonstrações do projeto](preview.md)

## Sumário

- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Pré-requisitos](#pré-requisitos)
- [Configuração e execução](#configuração-e-execução)
- [Rotas da aplicação](#rotas-da-aplicação)
- [Persistência de dados](#persistência-de-dados)
- [Segurança](#segurança)

## Funcionalidades

### Área pública

- Página inicial com apresentação da Mirantelly e de suas áreas de atuação.
- Catálogo de cursos e serviços com dados iniciais e registros ativos cadastrados no banco.
- Busca por nome, categoria ou descrição, com normalização de acentos.
- Filtro por tipo: curso ou serviço.
- Exibição de detalhes em janela modal, incluindo categoria, descrição, carga horária, valor e modalidade.
- Atualização do catálogo ao retornar à página e em intervalos de 30 segundos.
- Formulário de contato com validação dos campos, máscara de telefone e armazenamento da mensagem no banco.

### Área administrativa

- Autenticação de administradores com sessão.
- Cadastro de cursos e serviços com categoria, descrição, carga horária, modalidade, valor e status.
- Validação dos dados de cadastro no backend.
- Listagem das mensagens de contato em ordem decrescente de envio.
- Indicação de mensagens lidas e não lidas, com ação para marcar uma mensagem como lida.
- Encerramento da sessão por rota de logout.

## Tecnologias

| Camada | Tecnologias |
| --- | --- |
| Frontend | HTML5, CSS3 e JavaScript |
| Backend | Node.js e Express |
| Banco de dados | MariaDB, com o driver `mariadb` |
| Autenticação | `bcrypt` e `express-session` |
| Configuração | `dotenv` e variáveis de ambiente |

O frontend é servido diretamente pelo Express, sem etapa de compilação ou geração de arquivos estáticos.

## Estrutura do projeto

```text
mirantelly-fg-grupo08/
├── backend/
│   ├── controllers/          # Processamento das requisições
│   ├── data/                 # Cursos e serviços iniciais do catálogo
│   ├── database/             # Estrutura e registros iniciais do banco
│   ├── middlewares/          # Controle de acesso às rotas administrativas
│   ├── models/               # Consultas e operações no MariaDB
│   ├── routes/               # Definição das rotas HTTP
│   ├── scripts/              # Cadastro manual de administradores
│   ├── app.js                # Configuração da aplicação Express
│   ├── config.js             # Configuração do banco a partir do ambiente
│   ├── connect.js            # Pool de conexões com o MariaDB
│   └── server.js             # Inicialização do servidor HTTP
├── docs/                     # Anotações e documentação de apoio
├── frontend/
│   ├── assets/               # Fontes, ícones e imagens
│   ├── css/                  # Estilos compartilhados e por página
│   ├── js/                   # Comportamento das páginas e integração com rotas
│   └── pages/
│       ├── private/          # Login e páginas administrativas
│       └── public/           # Páginas institucionais, catálogo e contato
├── .env.example              # Referência das variáveis de ambiente
├── package.json              # Dependências do projeto
├── preview.md                # Capturas de tela e demonstrações
└── README.md                 # Documentação principal
```

## Pré-requisitos

- Node.js e npm.
- MariaDB em execução.
- Um cliente para importar os scripts SQL, como o phpMyAdmin.

## Configuração e execução

### 1. Instalar as dependências

Na raiz do projeto, execute:

```bash
npm install
```

### 2. Preparar o banco de dados

Com o MariaDB em execução, importe os arquivos abaixo na ordem indicada:

1. `backend/database/mirantelly.sql`: cria o banco `mirantelly` e suas tabelas.
2. `backend/database/registros-iniciais.sql`: cadastra tipos, modalidades, status e categorias utilizados pelo catálogo.

Os scripts devem ser aplicados em uma instalação nova do banco. O script de registros iniciais não deve ser executado novamente sobre dados já carregados.

No phpMyAdmin, utilize a opção **Importar** para cada arquivo. O Apache é necessário apenas para acessar essa interface; o backend se comunica diretamente com o MariaDB.

### 3. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, usando `.env.example` como referência. Exemplo de configuração:

```dotenv
DB_HOST=localhost
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=mirantelly
SESSION_SECRET=substitua_por_uma_chave_aleatoria
PORT=3000
```

Ajuste os valores à instalação local do MariaDB. Para gerar uma chave para `SESSION_SECRET`, execute o comando abaixo e copie o resultado para o `.env`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

| Variável | Uso |
| --- | --- |
| `DB_HOST` | Endereço do servidor MariaDB. |
| `DB_PORT` | Porta do MariaDB. |
| `DB_USER` | Usuário de acesso ao banco. |
| `DB_PASSWORD` | Senha do usuário do banco. |
| `DB_NAME` | Nome do banco; os scripts utilizam `mirantelly`. |
| `SESSION_SECRET` | Chave obrigatória para assinar a sessão. |
| `PORT` | Porta HTTP opcional; o padrão é `3000`. |
| `NODE_ENV` | Quando definido como `production`, ativa o atributo `secure` do cookie de sessão. |

O arquivo `.env` está listado no `.gitignore` e não deve ser versionado nem compartilhado com credenciais reais.

### 4. Criar um administrador

Após preparar o banco e o `.env`, execute:

```bash
node backend/scripts/criar-admin.js
```

O script solicita usuário e senha no terminal. A senha deve ter pelo menos 12 caracteres. Não há credenciais administrativas padrão no projeto; esse procedimento é necessário antes do primeiro acesso e não precisa ser repetido a cada inicialização.

### 5. Iniciar a aplicação

Na raiz do projeto, execute:

```bash
node backend/server.js
```

Com a configuração padrão, a aplicação estará disponível em `http://localhost:3000`.

| Endereço | Destino |
| --- | --- |
| `http://localhost:3000/` | Página inicial |
| `http://localhost:3000/public/busca.html` | Catálogo público |
| `http://localhost:3000/public/contato.html` | Formulário de contato |
| `http://localhost:3000/login` | Acesso administrativo |

## Rotas da aplicação

| Método | Rota | Finalidade |
| --- | --- | --- |
| `GET` | `/` | Exibir a página inicial. |
| `GET` | `/login` | Exibir a página de autenticação. |
| `POST` | `/login` | Validar as credenciais e criar a sessão. |
| `POST` | `/logout` | Encerrar a sessão administrativa. |
| `GET` | `/admin.html` | Exibir o cadastro de cursos e serviços. |
| `POST` | `/admin/cursos` | Cadastrar um curso ou serviço. |
| `GET` | `/admin/mensagens` | Exibir a página de mensagens recebidas. |
| `GET` | `/api/cursos` | Listar os itens ativos do catálogo. |
| `POST` | `/contato` | Registrar uma mensagem de contato. |
| `GET` | `/api/admin/mensagens` | Listar as mensagens de contato. |
| `PATCH` | `/api/admin/mensagens/:id/lida` | Marcar uma mensagem como lida. |

As páginas e operações administrativas de cadastro e gerenciamento de mensagens são protegidas pelo middleware de autenticação. Requisições sem sessão válida são redirecionadas para `/login`.

## Persistência de dados

O banco `mirantelly` é composto por:

- `usuarios`: credenciais administrativas, situação da conta e data de criação.
- `itens_catalogo`: cursos e serviços cadastrados pela área administrativa.
- `categorias`, `tipos`, `modalidades` e `status`: dados de referência relacionados aos itens do catálogo.
- `mensagens_contato`: dados enviados pelo formulário, data de envio e situação de leitura.

A rota pública do catálogo combina os registros ativos de `itens_catalogo` com os itens definidos em `backend/data/cursos_fixos.js`.

## Segurança

- As senhas dos administradores são armazenadas como hashes gerados com `bcrypt`, utilizando fator de custo 12 no script de cadastro.
- As consultas ao banco utilizam parâmetros para os valores fornecidos pela aplicação.
- O cookie de sessão usa `httpOnly` e `sameSite: lax`, tem duração de duas horas e recebe o atributo `secure` quando `NODE_ENV=production`.
- A sessão é regenerada após uma autenticação válida e destruída no logout.
- As respostas das rotas administrativas protegidas incluem `Cache-Control: no-store`.
- As páginas e os endpoints administrativos sensíveis exigem uma sessão autenticada.
