# 📖 Documentação - Hamburgueria Perfeita

## 🚀 Comece Rápido

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor
node server.js

# 3. Abrir no navegador
http://localhost:3000
```

---

## 📚 Documentos Disponíveis

### 1. **README.md** - Guia Principal ⭐
Documentação completa do projeto incluindo:
- ✅ Sobre o projeto
- ✅ Requisitos e instalação
- ✅ Configuração do banco de dados
- ✅ Estrutura de pastas
- ✅ Segurança
- ✅ Troubleshooting

**[Abrir README.md](./README.md)**

---

### 2. **API-ENDPOINTS.md** - Referência de API
Guia de todos os endpoints disponíveis:
- ✅ Autenticação (Login/Verificar Token)
- ✅ Gerenciamento de Usuários
- ✅ Gerenciamento de Produtos
- ✅ Exemplos com cURL e Postman
- ✅ Códigos de erro
- ✅ Headers de autenticação

**[Abrir API-ENDPOINTS.md](./API-ENDPOINTS.md)**

---

### 3. **DESENVOLVIMENTO.md** - Guia do Desenvolvedor
Informações para contribuidores e desenvolvimento:
- ✅ Configuração do ambiente
- ✅ Adicionando novos endpoints
- ✅ Trabalhando com banco de dados
- ✅ Frontend (requisições AJAX)
- ✅ Testes (Jest, cURL, Postman)
- ✅ Deploy (Heroku, VPS)
- ✅ Troubleshooting avançado

**[Abrir DESENVOLVIMENTO.md](./DESENVOLVIMENTO.md)**

---

## 🔑 Informações Essenciais

### Credenciais de Teste

| Campo | Valor |
|-------|-------|
| **Email** | admin@example.com |
| **Senha** | (configure após setup) |

### Portas e URLs

| Recurso | URL |
|---------|-----|
| **Servidor** | http://localhost:3000 |
| **Menu Principal** | http://localhost:3000/ |
| **Login** | http://localhost:3000/login.html |
| **Dashboard** | http://localhost:3000/dashboard |
| **Setup DB** | http://localhost:3000/setup |

### Tecnologias

- **Backend**: Node.js + Express
- **Banco**: MySQL (XAMPP)
- **Auth**: JWT + Bcrypt
- **Frontend**: HTML5 + CSS3 + JavaScript

---

## 🎯 Próximos Passos

1. **Começar**: Leia o [README.md](./README.md) para instalação
2. **Testar**: Use [API-ENDPOINTS.md](./API-ENDPOINTS.md) para fazer requisições
3. **Desenvolver**: Consulte [DESENVOLVIMENTO.md](./DESENVOLVIMENTO.md) para adicionar features

---

## 🐛 Precisa de Ajuda?

Veja a seção **Troubleshooting** em cada documento:
- Erros de conexão? → [README.md - Troubleshooting](./README.md#-troubleshooting)
- Erro em endpoint? → [API-ENDPOINTS.md - Códigos de Erro](./API-ENDPOINTS.md#-códigos-de-erro)
- Erro de desenvolvimento? → [DESENVOLVIMENTO.md - Troubleshooting](./DESENVOLVIMENTO.md#-troubleshooting)

---

## 📊 Estrutura do Projeto

```
hamburgueria-perfeita/
├── 📄 README.md              ← Documentação Principal
├── 📄 API-ENDPOINTS.md       ← Referência de API
├── 📄 DESENVOLVIMENTO.md     ← Guia do Desenvolvedor
├── 📄 INDEX.md              ← Este arquivo
├── server.js                ← Servidor principal
├── db.js                    ← Config do banco
├── db.sql                   ← Backup do banco
├── package.json             ← Dependências
├── public/                  ← Frontend (HTML/CSS/JS)
├── viws/                    ← Views/Páginas
├── assets/                  ← Recursos estáticos
└── img/                     ← Imagens gerais
```

---

## ⚡ Atalhos Úteis

### Terminal

```bash
# Instalar e iniciar
npm install && node server.js

# Com auto-reload (requer nodemon)
npm install -D nodemon
npx nodemon server.js

# Setup do banco (acesse no navegador)
curl http://localhost:3000/setup
```

### Teste Rápido de Endpoints

```bash
# 1. Login
curl -X POST http://localhost:3000/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"seu_hash"}'

# 2. Listar produtos
curl http://localhost:3000/produtos

# 3. Criar produto
curl -X POST http://localhost:3000/produtos \
  -H "Authorization: Bearer SEU_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"nome":"Novo","preco":5000}'
```

---

## 📞 Suporte Rápido

**Problema**: Conexão recusada no MySQL
```bash
# Abra XAMPP → Inicie MySQL
# Ou verifique: mysqladmin ping
```

**Problema**: Porta 3000 em uso
```bash
# Mude a porta em server.js ou:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Problema**: Módulos não encontrados
```bash
rm -rf node_modules
npm install
```

---

## 🔐 Segurança Importante

⚠️ **ANTES DE PUBLICAR:**

1. ✅ Altere `JWT_SECRET` em server.js
2. ✅ Mude a senha padrão do admin
3. ✅ Configure HTTPS em produção
4. ✅ Use variáveis de ambiente (.env)
5. ✅ Ative CORS se necessário
6. ✅ Implemente rate limiting

---

## 📈 Roadmap (Futuras Features)

- [ ] Autenticação com Google/GitHub
- [ ] Sistema de comentários/avaliações
- [ ] Carrinho de compras
- [ ] Pedidos e histórico
- [ ] Painel de analytics
- [ ] Notificações em tempo real (WebSocket)
- [ ] Upload de imagens (AWS S3)

---

## 📝 Histórico de Versões

| Versão | Data | Descrição |
|--------|------|-----------|
| 1.0.0 | 18/06/2026 | Versão inicial |

---

## 📄 Licença

ISC

---

## 👨‍💻 Desenvolvedor

Documentação criada em **18 de Junho de 2026**

---

**Última atualização**: 18 de Junho de 2026 ✨
