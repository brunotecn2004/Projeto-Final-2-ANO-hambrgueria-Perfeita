# 🍔 Hamburgueria Perfeita - API REST

## Visão Geral

Hamburgueria Perfeita é um projeto em Node.js com Express que fornece uma API REST para gerenciar os produtos de uma hamburgueria e autenticação via JWT.

O servidor também entrega páginas estáticas para o menu, login e dashboard administrativo.

## Recursos do Projeto

- Autenticação por JWT
- Login de usuário
- CRUD de produtos
- MySQL como banco de dados
- Rota de setup para inicializar o banco de dados
- Páginas estáticas servidas por Express

## Estrutura do Projeto

```
API/
├── .gitignore
├── README.md
├── API-ENDPOINTS.md
├── DESENVOLVIMENTO.md
├── INDEX.md
├── LEIA-ME.md
├── db.js
├── db.sql
├── package.json
├── package-lock.json
├── server.js
├── public/
├── viws/
├── assets/
└── img/
```

## Instalação

1. Abra o terminal na pasta do projeto:

```bash
cd c:\xampp\htdocs\API
```

2. Instale as dependências:

```bash
npm install
```

3. Garanta que o MySQL esteja rodando (pelo XAMPP ou serviço local).

4. Inicie o servidor:

```bash
node server.js
```

5. Acesse no navegador:

```
http://localhost:3000
```

## Configuração do Banco de Dados

O arquivo de conexão está em `db.js`:

```js
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'hamburgueria_perfeita',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

Se precisar, altere `user`, `password` e `database` para combinar com seu MySQL.

## Inicializar o Banco de Dados

Após iniciar o servidor, abra no navegador:

```
http://localhost:3000/setup
```

Essa rota cria as tabelas `users` e `produtos` e insere produtos de exemplo.

## Rotas Principais

### Páginas estáticas

- `/` ou `/menu` → Menu principal
- `/login.html` → Página de login
- `/dashboard` → Dashboard administrativo

### API de autenticação

- `POST /api/auth/login` → Login de usuário

Body exemplo:

```json
{
  "email": "admin@example.com",
  "password": "123"
}
```

Retorna:

```json
{
  "token": "<JWT_TOKEN>",
  "user": {
    "nome": "Administrador"
  }
}
```

### API de produtos

- `GET /api/produtos` → Lista produtos
- `POST /api/produtos` → Cria produto (requer token)
- `PUT /api/produtos/:id` → Atualiza produto (requer token)
- `DELETE /api/produtos/:id` → Deleta produto (requer token)

### Uso do token

Inclua o header:

```
Authorization: Bearer <TOKEN>
```

## Enviar para o GitHub

### 1. Instale o Git no Windows

Baixe e instale pelo site:

https://git-scm.com/download/win

### 2. Inicialize o repositório (se ainda não estiver inicializado)

```bash
git init
```

### 3. Adicione os arquivos

```bash
git add .
```

### 4. Faça o commit

```bash
git commit -m "Documentação atualizada e .gitignore corrigido"
```

### 5. Conecte ao repositório remoto

```bash
git remote add origin https://github.com/seu-usuario/seu-repo.git
git branch -M main
git push -u origin main
```

Substitua `seu-usuario` e `seu-repo` pelos seus dados.

## Observações

- O Git não está instalado no terminal deste ambiente, portanto não consigo enviar diretamente para o GitHub daqui.
- Depois de instalar o Git, você poderá rodar os comandos acima e o projeto será enviado.
