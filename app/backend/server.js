// app/backend/server.js

const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = 8000;

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE']
}));

app.use(express.json());

// Conexão com o banco de dados
const db = new sqlite3.Database('./soft_ecommerce.db', (err) => {
    if (err) {
        return console.error("Erro ao conectar ao banco de dados:", err.message);
    }
    console.log('Conectado ao banco de dados SQLite.');

    // Criação da Tabela de Usuários
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL
    )`, (err) => {
        if (err) {
            console.error("Erro ao criar a tabela 'users':", err.message);
        } else {
            console.log("Tabela 'users' verificada/criada com sucesso.");
        }
    });
    
    // CRIAÇÃO DA TABELA DE PRODUTOS (AGORA COM O CAMPO 'images'!)
    db.run(`CREATE TABLE IF NOT EXISTS products (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        images TEXT 
    )`, (err) => {
        if (err) {
            console.error("Erro ao criar a tabela 'products':", err.message);
        } else {
            console.log("Tabela 'products' verificada/criada com sucesso.");
        }
    });

});

// Rotas da API

// Rota para buscar todos os produtos
app.get('/api/products', (req, res) => {
    db.all("SELECT * FROM products", [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

// Rota para buscar um produto por ID
app.get('/api/products/:id', (req, res) => {
    const id = req.params.id;
    db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        if (row) {
            res.json(row);
        } else {
            res.status(404).json({ error: "Produto não encontrado" });
        }
    });
});

app.listen(port, () => {
    console.log(`[BACKEND] Servidor Express rodando na porta ${port}`);
});