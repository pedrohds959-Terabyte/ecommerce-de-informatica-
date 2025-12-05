import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Importa o Axios para comunicação HTTP

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!email || !password) {
            setError('Preencha todos os campos.');
            return;
        }

        // ===============================================
        // Lógica real de chamada ao Backend (Login)
        // ===============================================
        try {
            // Chamada POST para a rota /api/login no Backend (porta 8000)
            const response = await axios.post('http://localhost:8000/api/login', {
                email,
                password
            });

            // Login bem-sucedido (status 200)
            const { token, user } = response.data;

            // Armazenar o token de autenticação no armazenamento local
            localStorage.setItem('authToken', token);
            
            setSuccess(`Login bem-sucedido! Bem-vindo(a), ${user.name}. Redirecionando...`);
            console.log('Login bem-sucedido. Token salvo:', token);
            
            // Redireciona o usuário para a página inicial
            setTimeout(() => {
                navigate('/');
            }, 2000);

        } catch (err) {
            // Tratamento de erros do Backend (ex: 401 - Email ou senha incorretos)
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); 
            } else {
                setError('Erro ao se conectar com o servidor. Verifique o Backend (porta 8000).');
                console.error('Erro de conexão ou resposta:', err);
            }
        }
    };

    return (
        <div className="container mx-auto p-8 flex justify-center items-center min-h-[80vh]">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-indigo-600">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Fazer Login</h2>
                
                <form onSubmit={handleSubmit}>
                    {/* Mensagem de Erro */}
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    {/* Mensagem de Sucesso */}
                    {success && (
                        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-4" role="alert">
                            <span className="block sm:inline">{success}</span>
                        </div>
                    )}

                    {/* Campos do Formulário */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu.email@exemplo.com"
                        />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Senha
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-indigo-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="********"
                        />
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                        <button
                            type="submit"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200 w-full"
                        >
                            Entrar
                        </button>
                    </div>
                </form>

                <p className="text-center text-gray-600 text-sm mt-4">
                    Não tem uma conta? 
                    <Link to="/registro" className="text-indigo-600 hover:text-indigo-800 font-bold ml-1">
                        Registre-se agora
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;