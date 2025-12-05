import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'; // Importa o Axios para comunicação HTTP

const Registro = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(''); // Estado para mensagem de sucesso
    const navigate = useNavigate(); // Hook para redirecionar após o sucesso

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!name || !email || !password || !confirmPassword) {
            setError('Preencha todos os campos.');
            return;
        }

        if (password !== confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }
        
        // ===============================================
        // Lógica real de chamada ao Backend
        // ===============================================
        try {
            // Chamada POST para a rota /api/registro no Backend (porta 8000)
            const response = await axios.post('http://localhost:8000/api/registro', {
                name,
                email,
                password
            });

            // Se o registro for bem-sucedido (status 201)
            setSuccess('Registro realizado com sucesso! Redirecionando para o login...');
            console.log('Registro bem-sucedido:', response.data);

            // Armazenar o token de autenticação (opcional, mas bom para UX)
            // localStorage.setItem('token', response.data.token);
            
            // Redireciona o usuário para a página de login
            setTimeout(() => {
                navigate('/login');
            }, 2000);

        } catch (err) {
            // Se houver erro (ex: 409 - Email já existe, ou 500 - Erro no servidor)
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message); // Exibe a mensagem de erro do Backend
            } else {
                setError('Erro ao se conectar com o servidor. Verifique o Backend (porta 8000).');
                console.error('Erro de conexão:', err);
            }
        }
    };

    return (
        <div className="container mx-auto p-8 flex justify-center items-center min-h-[80vh]">
            <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md border-t-4 border-green-500">
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Criar Conta</h2>
                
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

                    {/* Campos do Formulário... (sem alteração) */}
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="name">
                            Nome Completo
                        </label>
                        <input
                            type="text"
                            id="name"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-green-500"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Seu nome"
                        />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-green-500"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="seu.email@exemplo.com"
                        />
                    </div>
                    
                    <div className="mb-4">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                            Senha
                        </label>
                        <input
                            type="password"
                            id="password"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:shadow-outline focus:border-green-500"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="********"
                        />
                    </div>
                    
                    <div className="mb-6">
                        <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="confirmPassword">
                            Confirmar Senha
                        </label>
                        <input
                            type="password"
                            id="confirmPassword"
                            className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline focus:border-green-500"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="********"
                        />
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded focus:outline-none focus:shadow-outline transition duration-200 w-full"
                        >
                            Registrar
                        </button>
                    </div>
                </form>

                <p className="text-center text-gray-600 text-sm mt-4">
                    Já tem uma conta? 
                    <Link to="/login" className="text-indigo-600 hover:text-indigo-800 font-bold ml-1">
                        Fazer Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Registro;