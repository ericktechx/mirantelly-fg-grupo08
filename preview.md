# Prévia do projeto

Esta página apresenta capturas das áreas pública e administrativa do Mirantelly, além de exemplos da persistência dos dados no MariaDB.

As imagens utilizam largura padronizada e mantêm a proporção original para preservar a legibilidade e a organização visual.

[Voltar à documentação principal](README.md)

## Área pública

### Página inicial

Apresentação da Mirantelly, navegação principal e destaques das áreas de cursos e serviços.

<p align="center">
  <img src="frontend/assets/img/site-view/home.png" alt="Página inicial do Mirantelly com apresentação institucional e destaques de cursos e serviços" width="960">
</p>

### Catálogo de cursos e serviços

Listagem dos itens disponíveis, com filtros por tipo, campo de busca e acesso aos detalhes de cada curso ou serviço.

<p align="center">
  <img src="frontend/assets/img/site-view/cursos.png" alt="Catálogo público com filtros e cartões de cursos e serviços" width="960">
</p>

### Formulário de contato

Formulário para envio de mensagens, acompanhado das informações de atendimento e dos canais de contato.

<p align="center">
  <img src="frontend/assets/img/site-view/contato.png" alt="Página de contato com formulário preenchido e informações de atendimento" width="960">
</p>

## Área administrativa

### Autenticação

Página de acesso restrito aos administradores cadastrados.

<p align="center">
  <img src="frontend/assets/img/site-view/login.png" alt="Tela de login da área administrativa" width="960">
</p>

### Cadastro de cursos e serviços

Formulário administrativo para inclusão de um item no catálogo, com informações de classificação, descrição, carga horária, modalidade, valor e status.

<p align="center">
  <img src="frontend/assets/img/site-view/admin.png" alt="Formulário administrativo preenchido para cadastro de um curso" width="960">
</p>

### Gerenciamento de mensagens

Listagem das mensagens recebidas pelo formulário de contato, com identificação da situação de leitura e ação para marcar uma mensagem como lida.

<p align="center">
  <img src="frontend/assets/img/site-view/mensagens.png" alt="Área administrativa com uma mensagem de contato não lida" width="960">
</p>

## Integração com o banco de dados

### Registro de um item no catálogo

Exemplo de curso cadastrado na tabela `itens_catalogo`, incluindo seus relacionamentos com categoria, tipo, modalidade, status e usuário administrador.

<p align="center">
  <img src="frontend/assets/img/site-view/admin-db.png" alt="Registro de curso cadastrado na tabela itens_catalogo exibido no phpMyAdmin" width="960">
</p>

### Atualização do catálogo público

Novo curso exibido no catálogo público após o cadastro e a atualização dos dados da página.

<p align="center">
  <img src="frontend/assets/img/site-view/cursos-atualizados.png" alt="Catálogo público atualizado com um novo curso cadastrado" width="960">
</p>

### Registro de uma mensagem de contato

Exemplo de mensagem armazenada na tabela `mensagens_contato`, com os dados do remetente, conteúdo, situação de leitura e data de envio.

<p align="center">
  <img src="frontend/assets/img/site-view/contato-db.png" alt="Mensagem de contato registrada na tabela mensagens_contato exibida no phpMyAdmin" width="960">
</p>

---

[Voltar à documentação principal](README.md)
