const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const bcrypt = require('bcrypt');

// Define o caminho para o arquivo do banco de dados (será criado na pasta backend)
const DB_PATH = path.join(__dirname, 'soft_ecommerce.db');

// Conecta ou cria o banco de dados
const db = new sqlite3.Database(DB_PATH, sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        console.error("Erro ao conectar ao banco de dados:", err.message);
    } else {
        console.log('Conectado ao banco de dados SQLite.');
        
        // Cria a tabela de usuários (se ainda não existir)
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        `, (err) => {
            if (err) {
                console.error("Erro ao criar tabela de usuários:", err.message);
            } else {
                console.log("Tabela 'users' verificada/criada com sucesso.");
                
                // Exemplo: Cria um usuário padrão para testes (se não existir)
                const TEST_EMAIL = 'teste@soft.com';
                const TEST_PASS = '123456';
                
                db.get(`SELECT * FROM users WHERE email = ?`, [TEST_EMAIL], (err, row) => {
                    if (err) {
                        console.error("Erro ao buscar usuário teste:", err.message);
                        return;
                    }
                    if (!row) {
                        // Criptografa a senha antes de inserir
                        const hashedPassword = bcrypt.hashSync(TEST_PASS, 10);
                        
                        db.run(`INSERT INTO users (name, email, password) VALUES (?, ?, ?)`, 
                            ['Usuário Teste', TEST_EMAIL, hashedPassword], 
                            function(err) {
                                if (err) {
                                    console.error("Erro ao inserir usuário teste:", err.message);
                                } else {
                                    console.log(`Usuário teste (${TEST_EMAIL}) criado com sucesso.`);
                                }
                            }
                        );
                    }
                });
            }
        });
    }
});

module.exports = db;