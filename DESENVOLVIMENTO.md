# 🛠️ Guia de Desenvolvimento - Hamburgueria Perfeita

## Índice

1. [Configuração do Ambiente de Desenvolvimento](#configuração-do-ambiente-de-desenvolvimento)
2. [Estrutura de Pastas](#estrutura-de-pastas)
3. [Adicionando Novos Endpoints](#adicionando-novos-endpoints)
4. [Trabalhando com o Banco de Dados](#trabalhando-com-o-banco-de-dados)
5. [Frontend](#frontend)
6. [Testes](#testes)
7. [Deploy](#deploy)
8. [Troubleshooting](#troubleshooting)

---

## 🔧 Configuração do Ambiente de Desenvolvimento

### 1. Clonar/Preparar Projeto

```bash
cd c:\xampp\htdocs\API
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Configurar Variáveis de Ambiente

Crie um arquivo `.env` na raiz:

```env
# Servidor
PORT=3000
NODE_ENV=development

# Banco de Dados
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=hamburgueria_perfeita

# Segurança
JWT_SECRET=sua_chave_secreta_muito_segura_aqui
JWT_EXPIRATION=7d

# Logging
LOG_LEVEL=debug
```

### 4. Instalar Editor Recomendado

Use **Visual Studio Code** com extensões:

```bash
# Extensões recomendadas para instalar:
# - REST Client (humanwhocodes.rest-client)
# - Thunder Client (rangav.vscode-thunder-client)
# - Prettier - Code formatter
# - ESLint
# - MySQL
```

### 5. Iniciar o Servidor

```bash
# Modo desenvolvimento
node server.js

# Ou com nodemon para auto-reload
npm install -D nodemon
npx nodemon server.js
```

---

## 📁 Estrutura de Pastas

```
API/
├── server.js           # Arquivo principal - MUDE AQUI para add endpoints
├── db.js               # Configuração do banco de dados
├── db.sql              # Backup do banco
│
├── public/             # Arquivos frontend (raiz do servidor)
│   ├── index.html      # Dashboard admin
│   ├── login.html      # Página login
│   ├── login.css
│   └── style.css
│
├── viws/               # Views (páginas iniciais)
│   ├── index.html
│   ├── index1.html
│   ├── login.html
│   └── style.css
│
├── assets/             # Recursos estáticos
│   ├── css/
│   ├── img/
│   └── js/
│
└── img/                # Imagens gerais
```

### Recomendação de Reorganização

Para um projeto mais escalável, considere:

```
API/
├── config/
│   ├── database.js
│   └── environment.js
│
├── controllers/
│   ├── userController.js
│   ├── productController.js
│   └── authController.js
│
├── routes/
│   ├── users.js
│   ├── products.js
│   └── auth.js
│
├── middleware/
│   ├── authentication.js
│   └── errorHandler.js
│
├── public/             # Frontend
├── server.js           # Arquivo principal
└── package.json
```

---

## ➕ Adicionando Novos Endpoints

### Estrutura Básica de um Endpoint

No `server.js`:

```javascript
// GET - Listar
app.get('/exemplo', async (req, res) => {
    try {
        const [results] = await db.query('SELECT * FROM exemplo');
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// POST - Criar
app.post('/exemplo', verificarToken, async (req, res) => {
    try {
        const { nome } = req.body;
        
        if (!nome) {
            return res.status(400).json({ error: 'Nome é obrigatório' });
        }
        
        const [result] = await db.query(
            'INSERT INTO exemplo (nome) VALUES (?)',
            [nome]
        );
        
        res.status(201).json({
            message: 'Exemplo criado',
            id: result.insertId
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// PUT - Atualizar
app.put('/exemplo/:id', verificarToken, async (req, res) => {
    try {
        const { id } = req.params;
        const { nome } = req.body;
        
        await db.query(
            'UPDATE exemplo SET nome = ? WHERE id = ?',
            [nome, id]
        );
        
        res.json({ message: 'Atualizado com sucesso' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// DELETE - Deletar
app.delete('/exemplo/:id', verificarToken, async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.query('DELETE FROM exemplo WHERE id = ?', [id]);
        
        res.json({ message: 'Deletado com sucesso' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
```

### Validação de Input

```javascript
app.post('/exemplo', verificarToken, async (req, res) => {
    try {
        const { nome, email } = req.body;
        
        // Validar campos obrigatórios
        if (!nome || !email) {
            return res.status(400).json({
                error: 'Nome e email são obrigatórios'
            });
        }
        
        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: 'Email inválido'
            });
        }
        
        // Validar tamanho
        if (nome.length < 3) {
            return res.status(400).json({
                error: 'Nome deve ter pelo menos 3 caracteres'
            });
        }
        
        // ... resto do código
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
```

---

## 🗄️ Trabalhando com o Banco de Dados

### Executar Query Básica

```javascript
// Query com resultado
const [results] = await db.query('SELECT * FROM users');

// Query com parâmetros
const [results] = await db.query(
    'SELECT * FROM users WHERE email = ?',
    ['admin@example.com']
);

// Query de inserção
const [result] = await db.query(
    'INSERT INTO users (nome, email, password) VALUES (?, ?, ?)',
    ['João', 'joao@example.com', 'senhaHash']
);

console.log(result.insertId); // ID do novo registro
```

### Criar Nova Tabela

```javascript
app.get('/criar-tabela', async (req, res) => {
    try {
        await db.query(`
            CREATE TABLE IF NOT EXISTS comentarios (
                id INT AUTO_INCREMENT PRIMARY KEY,
                usuario_id INT NOT NULL,
                produto_id INT NOT NULL,
                conteudo TEXT NOT NULL,
                rating INT DEFAULT 5,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                
                FOREIGN KEY (usuario_id) REFERENCES users(id),
                FOREIGN KEY (produto_id) REFERENCES produtos(id)
            )
        `);
        
        res.json({ message: 'Tabela criada com sucesso' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
```

### Backup do Banco

```bash
# Exportar banco
mysqldump -u root hamburgueria_perfeita > backup.sql

# Importar banco
mysql -u root hamburgueria_perfeita < backup.sql
```

---

## 🎨 Frontend

### Estrutura HTML

```html
<!-- public/index.html -->
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hamburgueria Perfeita</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div id="app"></div>
    <script src="app.js"></script>
</body>
</html>
```

### Fazer Requisições para API

```javascript
// GET - Listar produtos
fetch('/produtos')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Erro:', error));

// POST - Criar produto (requer token)
const token = localStorage.getItem('token');

fetch('/produtos', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
        nome: 'Novo Hambúrguer',
        descricao: 'Descrição',
        preco: 5000
    })
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Erro:', error));

// DELETE - Remover produto
fetch('/produtos/1', {
    method: 'DELETE',
    headers: {
        'Authorization': `Bearer ${token}`
    }
})
.then(response => response.json())
.then(data => console.log(data));
```

### Armazenar Token (Segurança)

```javascript
// Após login bem-sucedido
const response = await fetch('/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
});

const data = await response.json();

// Armazenar token
localStorage.setItem('token', data.token);

// Usar em requisições posteriores
const token = localStorage.getItem('token');
```

---

## 🧪 Testes

### Teste Manual com cURL

```bash
# Login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"senha"}'

# Listar produtos
curl http://localhost:3000/produtos

# Criar produto (com token)
curl -X POST http://localhost:3000/produtos \
  -H "Authorization: Bearer TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Novo","preco":5000}'
```

### Teste com Postman

1. Abra Postman
2. Crie uma nova Collection "Hamburgueria Perfeita"
3. Adicione requisições para cada endpoint
4. Configure a variável `token` após o login

### Teste Automatizado (Jest)

Instale Jest:

```bash
npm install --save-dev jest
```

Crie `test.js`:

```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:3000';

describe('API Tests', () => {
    let token;
    
    test('Should login user', async () => {
        const response = await axios.post(`${BASE_URL}/login`, {
            email: 'admin@example.com',
            password: 'senha123'
        });
        
        token = response.data.token;
        expect(response.status).toBe(200);
        expect(token).toBeDefined();
    });
    
    test('Should get products', async () => {
        const response = await axios.get(`${BASE_URL}/produtos`);
        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBe(true);
    });
});
```

Execute:

```bash
npx jest
```

---

## 🚀 Deploy

### Deploy no Heroku

```bash
# 1. Criar account no Heroku
# 2. Instalar CLI do Heroku
npm install -g heroku

# 3. Login
heroku login

# 4. Criar app
heroku create hamburgueria-perfeita

# 5. Configurar variáveis de ambiente
heroku config:set JWT_SECRET=sua_chave_secreta
heroku config:set DB_HOST=seu_host_mysql

# 6. Deploy
git push heroku main

# 7. Ver logs
heroku logs --tail
```

### Deploy em VPS/Servidor Linux

```bash
# SSH para servidor
ssh user@seu_servidor.com

# Clonar repositório
git clone seu_repositorio.git
cd API

# Instalar dependências
npm install

# Instalar PM2 (gestor de processos)
npm install -g pm2

# Iniciar aplicação
pm2 start server.js --name "hamburgueria-api"

# Configurar para iniciar na boot
pm2 startup
pm2 save

# Ver status
pm2 status
```

---

## 🐛 Troubleshooting

### Problema: "Cannot find module 'express'"

**Solução:**
```bash
npm install
```

### Problema: "EADDRINUSE: address already in use :::3000"

**Solução:**
```bash
# Encontrar processo na porta 3000
netstat -ano | findstr :3000

# Matar processo (Windows)
taskkill /PID <PID> /F

# Ou mudar porta no server.js
app.listen(3001)
```

### Problema: "ER_ACCESS_DENIED_FOR_USER"

**Solução:**
1. Verifique credenciais do MySQL em `db.js`
2. Confirme que MySQL está rodando
3. Teste conexão:
```bash
mysql -u root -p hamburgueria_perfeita
```

### Problema: "Token inválido"

**Solução:**
1. Certifique-se que JWT_SECRET é igual em server.js e .env
2. Verifique formato do token no header: `Bearer TOKEN`
3. Regenere o token fazendo login novamente

### Problema: Endpoint retorna 404

**Solução:**
1. Verifique se a rota está definida em server.js
2. Confira o método HTTP (GET, POST, etc.)
3. Verifique se não há typo na URL
4. Veja se há middleware de verificação de token

---

## 📚 Recursos Úteis

- [Express Documentation](https://expressjs.com/)
- [MySQL2 Documentation](https://github.com/sidorares/node-mysql2)
- [JWT.io](https://jwt.io/)
- [Bcrypt npm](https://www.npmjs.com/package/bcrypt)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

**Última atualização**: 18 de Junho de 2026
