# Soft E-Commerce - Loja Full-Stack MERN

Projeto de e-commerce completo desenvolvido com arquitetura **MERN** (usando SQLite no lugar do MongoDB), focado em performance, segurança e usabilidade. Permite navegação, adição ao carrinho, autenticação de usuário e processo de checkout seguro.

## ✨ Principais Funcionalidades

* **Autenticação JWT:** Rotas protegidas por token (Checkout, Minha Conta).
* **Gestão de Estado:** Uso da Context API do React para gerenciamento do carrinho em tempo real.
* **API RESTful:** Comunicação assíncrona entre Frontend e Backend para listagem de produtos e checkout.
* **Lógica de Carrinho:** Adicionar, remover e atualizar quantidades no carrinho.
* **Busca e Filtro:** Filtragem de produtos em tempo real no Frontend.

## 🚀 Tecnologias Utilizadas

| Categoria | Tecnologia |
| :--- | :--- |
| **Frontend** | React, Vite (bundler), React Router DOM |
| **Backend** | Node.js, Express.js |
| **Banco de Dados** | SQLite (Persistência de Dados) |
| **Estilização** | Tailwind CSS (Design Rápido e Moderno) |
| **Segurança** | JSON Web Tokens (JWT) para Autenticação |

## ⚙️ Instalação e Execução

Você precisará do Node.js (versão 16+) e do npm instalados.

### 1. Preparação

1.  Clone o repositório (ou acesse a pasta do projeto).
2.  Instale as dependências do **Backend** (`app/backend`):
    ```bash
    npm install
    ```
3.  Instale as dependências do **Frontend** (`app/frontend`):
    ```bash
    npm install
    ```

### 2. Inicialização (Três Terminais)

O projeto exige 3 processos rodando em paralelo para o Tailwind CSS compilar e o projeto funcionar.

#### Terminal 1: Backend (API)
```bash
cd app/backend
node server.js