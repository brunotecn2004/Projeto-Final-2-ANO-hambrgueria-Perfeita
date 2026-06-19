# 📡 Guia Completo de Endpoints - Hamburgueria Perfeita API

## Índice

1. [Autenticação](#autenticação)
2. [Usuários](#usuários)
3. [Produtos](#produtos)
4. [Páginas Estáticas](#páginas-estáticas)
5. [Setup](#setup)
6. [Códigos de Erro](#códigos-de-erro)

---

## 🔐 Autenticação

### Login
Faz o login do usuário e retorna um token JWT.

```
POST /login
```

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "email": "admin@example.com",
  "password": "senha123"
}
```

**Resposta Sucesso (200):**
```json
{
  "message": "Login bem-sucedido",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "nome": "Administrador",
    "email": "admin@example.com"
  }
}
```

**Resposta Erro (400/401):**
```json
{
  "error": "Email ou senha incorretos"
}
```

### Verificar Token
Verifica se o token JWT é válido.

```
GET /verificarToken
Headers: Authorization: Bearer {token}
```

**Resposta Sucesso (200):**
```json
{
  "valido": true,
  "user": {
    "id": 1,
    "email": "admin@example.com"
  }
}
```

---

## 👥 Usuários

### Registrar Novo Usuário
Cria um novo usuário no sistema.

```
POST /register
```

**Headers:**
```
Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nome": "João Silva",
  "email": "joao@example.com",
  "password": "senha123"
}
```

**Resposta Sucesso (201):**
```json
{
  "message": "Usuário criado com sucesso",
  "user": {
    "id": 3,
    "nome": "João Silva",
    "email": "joao@example.com"
  }
}
```

**Resposta Erro (400):**
```json
{
  "error": "Email já existe no sistema"
}
```

### Listar Todos os Usuários
Retorna todos os usuários (requer autenticação).

```
GET /usuarios
Headers: Authorization: Bearer {token}
```

**Resposta Sucesso (200):**
```json
[
  {
    "id": 1,
    "nome": "Administrador",
    "email": "admin@example.com",
    "created_at": "2026-06-18T21:05:45.000Z"
  },
  {
    "id": 2,
    "nome": "Usuário Teste",
    "email": "usuario@example.com",
    "created_at": "2026-06-18T21:05:45.000Z"
  }
]
```

### Obter Usuário por ID
Retorna informações de um usuário específico.

```
GET /usuarios/:id
Headers: Authorization: Bearer {token}
```

**Parâmetros:**
- `id` (number, required): ID do usuário

**Exemplo:**
```
GET /usuarios/1
```

**Resposta Sucesso (200):**
```json
{
  "id": 1,
  "nome": "Administrador",
  "email": "admin@example.com",
  "created_at": "2026-06-18T21:05:45.000Z"
}
```

### Atualizar Usuário
Atualiza informações de um usuário.

```
PUT /usuarios/:id
Headers: Authorization: Bearer {token}
```

**Body (JSON):**
```json
{
  "nome": "Admin Atualizado",
  "email": "admin.novo@example.com"
}
```

**Resposta Sucesso (200):**
```json
{
  "message": "Usuário atualizado com sucesso",
  "user": {
    "id": 1,
    "nome": "Admin Atualizado",
    "email": "admin.novo@example.com"
  }
}
```

### Deletar Usuário
Remove um usuário do sistema.

```
DELETE /usuarios/:id
Headers: Authorization: Bearer {token}
```

**Resposta Sucesso (200):**
```json
{
  "message": "Usuário deletado com sucesso"
}
```

---

## 🍔 Produtos

### Listar Todos os Produtos
Retorna todos os hambúrgueres disponíveis.

```
GET /produtos
```

**Resposta Sucesso (200):**
```json
[
  {
    "id": 2,
    "nome": "Hambúrguer Duplo",
    "descricao": "Dois suculentos hambúrgueres com duplo queijo e bacon",
    "preco": 650.00,
    "imagem_url": "./cofe_card3-removebg-preview.png",
    "created_at": "2026-06-18T21:05:45.000Z"
  },
  {
    "id": 3,
    "nome": "Hambúrguer Gourmet",
    "descricao": "Hambúrguer premium com carne especial, pimentão e molho caseiro",
    "preco": 850.00,
    "imagem_url": "./cafe2-removebg-preview.png",
    "created_at": "2026-06-18T21:05:45.000Z"
  }
]
```

### Obter Produto por ID
Retorna informações de um produto específico.

```
GET /produtos/:id
```

**Exemplo:**
```
GET /produtos/2
```

**Resposta Sucesso (200):**
```json
{
  "id": 2,
  "nome": "Hambúrguer Duplo",
  "descricao": "Dois suculentos hambúrgueres com duplo queijo e bacon",
  "preco": 650.00,
  "imagem_url": "./cofe_card3-removebg-preview.png",
  "created_at": "2026-06-18T21:05:45.000Z"
}
```

### Criar Novo Produto
Cria um novo produto (requer autenticação).

```
POST /produtos
Headers: Authorization: Bearer {token}
         Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nome": "Hambúrguer X",
  "descricao": "Novo hambúrguer especial",
  "preco": 5999.00,
  "imagem_url": "./imagem.png"
}
```

**Resposta Sucesso (201):**
```json
{
  "message": "Produto criado com sucesso",
  "product": {
    "id": 9,
    "nome": "Hambúrguer X",
    "descricao": "Novo hambúrguer especial",
    "preco": 5999.00,
    "imagem_url": "./imagem.png"
  }
}
```

### Atualizar Produto
Atualiza informações de um produto.

```
PUT /produtos/:id
Headers: Authorization: Bearer {token}
         Content-Type: application/json
```

**Body (JSON):**
```json
{
  "nome": "Hambúrguer X Premium",
  "preco": 6999.00
}
```

**Resposta Sucesso (200):**
```json
{
  "message": "Produto atualizado com sucesso",
  "product": {
    "id": 9,
    "nome": "Hambúrguer X Premium",
    "preco": 6999.00
  }
}
```

### Deletar Produto
Remove um produto do catálogo.

```
DELETE /produtos/:id
Headers: Authorization: Bearer {token}
```

**Resposta Sucesso (200):**
```json
{
  "message": "Produto deletado com sucesso"
}
```

---

## 📄 Páginas Estáticas

### Página Inicial / Menu
Retorna a página do menu principal da aplicação.

```
GET /
GET /menu
```

**Retorna:** HTML (arquivo `index1.html`)

### Página de Login
Retorna a página de login.

```
GET /login.html
```

**Retorna:** HTML (arquivo `login.html`)

### Dashboard Administrativo
Retorna o painel de administração.

```
GET /dashboard
```

**Retorna:** HTML (arquivo `index.html`)

---

## 🔧 Setup

### Inicializar Banco de Dados
Cria as tabelas necessárias e insere dados de exemplo.

```
GET /setup
```

**O que faz:**
1. Cria tabela `users` (se não existir)
2. Cria tabela `produtos` (se não existir)
3. Insere 6 produtos de exemplo
4. Insere 2 usuários de exemplo

**Resposta Sucesso (200):**
```json
{
  "message": "Banco de dados inicializado com sucesso",
  "produtos_inseridos": 6,
  "usuarios_preparados": 2
}
```

**⚠️ IMPORTANTE:** Execute apenas uma vez!

---

## 🚫 Códigos de Erro

| Código | Mensagem | Descrição |
|--------|----------|-----------|
| **200** | OK | Requisição bem-sucedida |
| **201** | Created | Recurso criado com sucesso |
| **400** | Bad Request | Dados inválidos ou incompletos |
| **401** | Unauthorized | Autenticação necessária |
| **403** | Forbidden | Token inválido ou expirado |
| **404** | Not Found | Recurso não encontrado |
| **409** | Conflict | Email ou recurso já existe |
| **500** | Server Error | Erro interno do servidor |

---

## 🔑 Segurança - Headers de Autenticação

Para rotas protegidas, sempre inclua:

```
Authorization: Bearer SEU_TOKEN_JWT_AQUI
```

**Exemplo com cURL:**
```bash
curl -X GET http://localhost:3000/usuarios \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Exemplo com JavaScript/Fetch:**
```javascript
const token = localStorage.getItem('token');

fetch('http://localhost:3000/usuarios', {
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data));
```

---

## 📋 Limites

| Recurso | Limite |
|---------|--------|
| **Tamanho de JSON** | 50MB (incluindo imagens Base64) |
| **Conexões Simultâneas** | 10 |
| **Campo de Imagem** | LONGTEXT (aceita Base64) |

---

## 🧪 Exemplos de Uso com Postman

### 1. Login

```
Method: POST
URL: http://localhost:3000/login
Body (JSON):
{
  "email": "admin@example.com",
  "password": "senha123"
}
```

### 2. Listar Produtos

```
Method: GET
URL: http://localhost:3000/produtos
```

### 3. Criar Produto

```
Method: POST
URL: http://localhost:3000/produtos
Headers:
  Authorization: Bearer {token}
  Content-Type: application/json
Body (JSON):
{
  "nome": "Hambúrguer Novo",
  "descricao": "Descrição do novo hambúrguer",
  "preco": 4500.00,
  "imagem_url": "./imagem.png"
}
```

---

**Última atualização**: 18 de Junho de 2026
