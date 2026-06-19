# 📋 INSTRUÇÕES PARA EXIBIR DADOS NA PÁGINA

## ✅ Passos para Colocar em Funcionamento

### 1️⃣ **Verificar se o MySQL está rodando**
   - Abra o XAMPP Control Panel
   - Inicie o **MySQL** (Apache também deve estar rodando)
   - Verifique se está rodando em `localhost:3306`

### 2️⃣ **Iniciar o Servidor Node.js**
   Abra o terminal na pasta do projeto e execute:
   ```
   node server.js
   ```
   
   Você deverá ver: `🚀 Sistema rodando com sucesso em http://localhost:3000`

### 3️⃣ **Inicializar o Banco de Dados**
   Abra seu navegador e acesse:
   ```
   http://localhost:3000/setup
   ```
   
   Você verá uma mensagem: `✅ Banco de dados inicializado com sucesso!`
   
   ⚠️ **Faça isso apenas uma vez!** Depois não precisa mais.

### 4️⃣ **Acessar a Página com os Dados**
   Agora acesse a página com os produtos:
   ```
   http://localhost:3000/menu
   ```
   
   🎉 Você verá os hambúrgueres e os preços aparecerem dinamicamente!

---

## 📝 O que foi feito:

✅ **server.js** - Adicionado:
   - Rota `/menu` para servir `viws/index1.html`
   - Rota `/setup` para inicializar o banco de dados automaticamente
   - Pasta `viws` agora é servida como arquivos estáticos

✅ **crud.sql** - Criado com:
   - Estrutura das tabelas (users e produtos)
   - 6 produtos de exemplo (hambúrgueres)

✅ **index1.html** - Já possui:
   - Código JavaScript para carregar produtos da API
   - Cards para exibir cada produto
   - Botão para adicionar itens ao pedido

---

## 🔍 Como Funciona:

1. Quando você acessa `/menu`, o servidor envia o HTML
2. O JavaScript no HTML executa `renderizarProdutosNoSite()`
3. Essa função faz uma requisição para `/api/produtos`
4. O servidor busca os produtos no banco de dados MySQL
5. Os dados voltam em JSON e são exibidos como cards na página

---

## 🚀 Pronto! A página agora vai exibir todos os dados do banco de dados!

Qualquer dúvida, é só avisar! 😊
