# BlogsAPI

Este projeto é uma API para gerenciamento de blogs, desenvolvida como parte do curso da Trybe. A API permite criar, listar, atualizar e deletar posts e usuários, além de autenticação via JWT.

## Sumário

- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Como Usar](#como-usar)
- [Endpoints](#endpoints)
- [Testes](#testes)
- [Contribuição](#contribuição)
- [Licença](#licença)

## Tecnologias Utilizadas

- Node.js
- Express
- Sequelize (ORM)
- MySQL
- JWT (JSON Web Token)
- Docker (opcional)

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/seu-usuario/BlogsAPI.git
   cd BlogsAPI
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Configure o banco de dados MySQL e atualize as variáveis de ambiente em `.env`.

## Configuração

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
MYSQL_USER=seu_usuario
MYSQL_PASSWORD=sua_senha
MYSQL_HOST=localhost
MYSQL_DB_NAME=blogs_api
JWT_SECRET=sua_chave_secreta
```

## Como Usar

1. Inicie o servidor:
   ```bash
   npm start
   ```
2. Acesse a API em `http://localhost:3000`.

## Endpoints

### Usuários

- `POST /user` - Cria um novo usuário
- `GET /user` - Lista todos os usuários
- `GET /user/:id` - Busca usuário por ID
- `DELETE /user/me` - Deleta o próprio usuário

### Login

- `POST /login` - Realiza login e retorna um token JWT

### Categorias

- `POST /categories` - Cria uma nova categoria
- `GET /categories` - Lista todas as categorias

### Posts

- `POST /post` - Cria um novo post
- `GET /post` - Lista todos os posts
- `GET /post/:id` - Busca post por ID
- `PUT /post/:id` - Atualiza um post
- `DELETE /post/:id` - Deleta um post

## Testes

Para rodar os testes, utilize:

```bash
npm test
```
