# API Connect

## Objetivo

A API Connect é uma API REST desenvolvida como MVP para o gerenciamento de usuários. A aplicação permite cadastrar, consultar, atualizar e remover usuários por meio de requisições HTTP, utilizando respostas padronizadas no formato JSON.

## Tecnologias utilizadas

* Node.js
* Express
* JavaScript
* REST API
* JSON
* Armazenamento em memória

## Instalação

Após clonar o repositório, entre na pasta do projeto e instale as dependências:

```bash
npm install
```

## Execução

Para iniciar a aplicação em modo de desenvolvimento:

```bash
npm run dev
```

O servidor será executado em:

```text
http://localhost:3000
```

## Endpoints

| Método | Endpoint        | Descrição                |
| ------ | --------------- | ------------------------ |
| GET    | `/usuarios`     | Lista todos os usuários  |
| GET    | `/usuarios/:id` | Busca um usuário pelo ID |
| POST   | `/usuarios`     | Cadastra um novo usuário |
| PUT    | `/usuarios/:id` | Atualiza um usuário      |
| DELETE | `/usuarios/:id` | Remove um usuário        |

## Exemplos

### Cadastro de usuário

**POST** `/usuarios`

```json
{
  "nome": "João da Silva",
  "email": "joao@email.com"
}
```

Resposta:

```json
{
  "data": {
    "id": 1,
    "nome": "João da Silva",
    "email": "joao@email.com"
  }
}
```

### Listagem de usuários

**GET** `/usuarios`

```json
{
  "data": [
    {
      "id": 1,
      "nome": "João da Silva",
      "email": "joao@email.com"
    }
  ]
}
```

### Busca por ID

**GET** `/usuarios/1`

### Atualização

**PUT** `/usuarios/1`

```json
{
  "nome": "João Atualizado",
  "email": "joaoatualizado@email.com"
}
```

### Remoção

**DELETE** `/usuarios/1`

## Validação

O cadastro e a atualização exigem os campos `nome` e `email`. Quando os dados obrigatórios não são informados, a API retorna o status HTTP `400 Bad Request`.

## Tratamento de erros

Quando um usuário não é encontrado, a API retorna `404 Not Found`.

Exemplo:

```json
{
  "error": "Usuário não encontrado"
}
```

## Estrutura do projeto

```text
api-connect/
├── src/
│   ├── controllers/
│   │   └── usuarioController.js
│   ├── routes/
│   │   └── usuarioRoutes.js
│   ├── data/
│   │   └── usuarios.js
│   └── server.js
├── .gitignore
├── package.json
└── README.md
```
