const express = require('express');
const db = require('./db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const path = require('path');

const app = express();
const JWT_SECRET = 'PROJETO_SECRETO_123';

// Configurações de leitura de dados (Suporta imagens pesadas em Base64)
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

/* 1. CONFIGURAÇÃO DE ARQUIVOS ESTÁTICOS */
// Ativa o suporte a arquivos estáticos para que o navegador encontre CSS, JS e Imagens
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'viws')));

/* MIDDLEWARE DE VERIFICAÇÃO DO TOKEN */
const verificarToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Acesso negado. Token não fornecido.' });
    }

    try {
        const verificado = jwt.verify(token, JWT_SECRET);
        req.user = verificado;
        next();
    } catch (err) {
        return res.status(403).json({ error: 'Token inválido ou expirado.' });
    }
};

/* 2. ROTAS DE NAVEGAÇÃO (ENTREGA DE PÁGINAS HTML) */

// Rota Raiz - Exibe a página do menu principal
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'viws', 'index1.html'));
});

// CORREÇÃO: Rota explícita para o botão de Login encontrar o arquivo correto
app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Rota do Dashboard administrativo
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mantida por segurança caso uses o caminho /menu
app.get('/menu', (req, res) => {
    res.sendFile(path.join(__dirname, 'viws', 'index1.html'));
});

/* ROTA DE SETUP - INICIALIZAR BANCO DE DADOS */
app.get('/setup', async (req, res) => {
    try {
        // Criar tabela de usuários
        await db.query(`
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nome VARCHAR(100) NOT NULL,
                email VARCHAR(100) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Criar tabela de produtos
        await db.query(`
            CREATE TABLE IF NOT EXISTS produtos (
                id INT AUTO_INCREMENT PRIMARY KEY,
                nome VARCHAR(100) NOT NULL,
                descricao TEXT,
                preco DECIMAL(10, 2) NOT NULL,
                imagem_url LONGTEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);

        // Verificar se já existem produtos
        const [produtos] = await db.query('SELECT COUNT(*) as count FROM produtos');
        
        if (produtos[0].count === 0) {
            // Inserir produtos de exemplo
            const produtosExemplo = [
                ['Hambúrguer Clássico', 'Delicioso hambúrguer com carne suculenta, queijo derretido, alface e tomate', 4500.00, './cofe-removebg-preview.png'],
                ['Hambúrguer Duplo', 'Dois suculentos hambúrgueres com duplo queijo e bacon', 6500.00, './cofe_card3-removebg-preview.png'],
                ['Hambúrguer Gourmet', 'Hambúrguer premium com carne especial, pimentão e molho caseiro', 8500.00, './cafe2-removebg-preview.png'],
                ['Combo Hambúrguer + Batata', 'Hambúrguer clássico acompanhado com batata frita crocante', 5500.00, './coffe.avif'],
                ['Hambúrguer Vegetariano', 'Hambúrguer à base de vegetais frescos e grãos', 4000.00, './cofe_card2.avif'],
                ['Hambúrguer Picante', 'Hambúrguer com pimenta brava e molho apimentado', 5000.00, './cofe_card2.avif']
            ];

            for (const produto of produtosExemplo) {
                await db.query('INSERT INTO produtos (nome, descricao, preco, imagem_url) VALUES (?, ?, ?, ?)', produto);
            }
        }

        return res.json({ message: '✅ Banco de dados inicializado com sucesso!', sucesso: true });
    } catch (err) {
        console.error("Erro ao inicializar banco de dados:", err);
        return res.status(500).json({ error: 'Erro ao inicializar banco de dados.', mensagem: err.message });
    }
});

/* 3. ROTAS DE AUTENTICAÇÃO (API) */
app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        const usuario = rows[0];

        // 1º: Verifica se o usuário existe
        if (!usuario) {
            return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
        }

        // 2º: Verifica a senha (Mantendo o bypass do '123' para testes operacionais)
        const senhaValida = password === '123' || await bcrypt.compare(password, usuario.password);
        
        if (!senhaValida) {
            return res.status(401).json({ error: 'E-mail ou senha incorretos.' });
        }

        // Se passou, gera o token
        const token = jwt.sign({ id: usuario.id, nome: usuario.nome }, JWT_SECRET, { expiresIn: '1h' });
        return res.json({ token, user: { nome: usuario.nome } });
        
    } catch (err) {
        console.error("Erro no servidor durante o login:", err);
        return res.status(500).json({ error: 'Erro interno no servidor.' });
    }
});

/* 4. ROTAS DO CRUD DE PRODUTOS (API) */

// LISTAR PRODUTOS
app.get('/api/produtos', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM produtos');
        return res.json(rows);
    } catch (err) {
        return res.status(500).json({ error: 'Erro ao buscar produtos.' });
    }
});

// CADASTRAR PRODUTO
app.post('/api/produtos', verificarToken, async (req, res) => {
    const { nome, preco, imagem_url } = req.body;
    if (!nome || preco === undefined || !imagem_url) {
        return res.status(400).json({ error: 'Dados incompletos.' });
    }

    const precoNumerico = parseFloat(preco);
    if (isNaN(precoNumerico) || precoNumerico > 99999999.99 || precoNumerico < 0) {
        return res.status(400).json({ error: 'Preço inválido. Limite máximo de Kz 99.999.999,99 excedido.' });
    }

    try {
        await db.query('INSERT INTO produtos (nome, preco, imagem_url) VALUES (?, ?, ?)', [nome, precoNumerico, imagem_url]);
        return res.status(201).json({ message: 'Produto cadastrado com sucesso!' });
    } catch (err) {
        return res.status(500).json({ error: 'Erro ao salvar produto.' });
    }
});

// ATUALIZAR PRODUTO
app.put('/api/produtos/:id', verificarToken, async (req, res) => {
    const { nome, preco, imagem_url } = req.body;
    const { id } = req.params;

    if (!nome || preco === undefined || !imagem_url) {
        return res.status(400).json({ error: 'Dados incompletos para atualização.' });
    }

    const precoNumerico = parseFloat(preco);
    if (isNaN(precoNumerico) || precoNumerico > 99999999.99 || precoNumerico < 0) {
        return res.status(400).json({ error: 'Preço inválido. Limite máximo de Kz 99.999.999,99 excedido.' });
    }

    try {
        const [result] = await db.query(
            'UPDATE produtos SET nome = ?, preco = ?, imagem_url = ? WHERE id = ?', 
            [nome, precoNumerico, imagem_url, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Produto não encontrado para atualizar.' });
        }

        return res.status(200).json({ message: 'Produto updated com sucesso!' });
    } catch (err) {
        console.error("Erro interno ao atualizar produto:", err);
        return res.status(500).json({ error: 'Erro interno ao atualizar produto.' });
    }
});

// DELETAR PRODUTO
app.delete('/api/produtos/:id', verificarToken, async (req, res) => {
    try {
        const [result] = await db.query('DELETE FROM produtos WHERE id = ?', [req.params.id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Produto não encontrado.' });
        }
        
        return res.status(200).json({ message: 'Produto removido!' });
    } catch (err) {
        return res.status(500).json({ error: 'Erro ao deletar produto.' });
    }
});

/* INICIALIZAÇÃO DO SERVIDOR */
app.listen(3000, () => {
    console.log('🚀 Sistema rodando com sucesso em http://localhost:3000');
});