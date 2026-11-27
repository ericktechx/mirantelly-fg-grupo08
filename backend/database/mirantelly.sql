-- Criar o Database
CREATE DATABASE IF NOT EXISTS mirantelly;
USE mirantelly;

-- TABELA: USUARIOS
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- TABELA: CATEGORIAS
CREATE TABLE categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE
);


-- TABELA: TIPOS
CREATE TABLE tipos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(30) NOT NULL UNIQUE
);


-- TABELA: MODALIDADES
CREATE TABLE modalidades (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(50) NOT NULL UNIQUE
);


-- TABELA: STATUS
CREATE TABLE status (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(30) NOT NULL UNIQUE
);


-- TABELA: ITENS_CATALOGO
CREATE TABLE itens_catalogo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    
    # Chaves Estrangeiras
    categoria_id INT NOT NULL,
    tipo_id INT NOT NULL,
    modalidade_id INT,
    status_id INT NOT NULL,
    usuario_id INT NOT NULL,
    # --------------------------

    carga_horaria INT,
    valor DECIMAL(10,2),
    criado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
	# Referenciando Chaves Estrangeiras
    FOREIGN KEY (categoria_id) REFERENCES categorias(id),
    FOREIGN KEY (tipo_id) REFERENCES tipos(id),
    FOREIGN KEY (modalidade_id) REFERENCES modalidades(id),
    FOREIGN KEY (status_id) REFERENCES status(id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);


-- TABELA: Mensagens_Contato
CREATE TABLE mensagens_contato (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    mensagem TEXT NOT NULL,
    enviado_em DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lida BOOLEAN NOT NULL DEFAULT FALSE
);
