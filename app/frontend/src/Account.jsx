import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Account = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('authToken');

        if (!token) {
            // Se não houver token, redireciona para o login
            navigate('/login');
            return;
        }

        // ====================================================
        // Lógica Simplificada para Exibir Dados do Usuário
        //
        // Em um projeto real, você faria uma chamada PROTEGIDA
        // ao Backend para obter os dados do usuário (ex: /api/user).
        // Aqui, vamos SIMULAR os dados, assumindo um usuário genérico:
        // ====================================================
        
        // Simulação: se o token existe, assume que o usuário é 'teste'
        // Na vida real, você decodificaria o token para obter email/id.
        const mockUser = {
            name: "Pedro Teste", // Em um sistema real, viria do token ou API
            email: "teste@soft.com", 
            memberSince: "Janeiro de 2024"
        };
        
        setUser(mockUser);
        setLoading(false);
        
    }, [navigate]);
    
    // Função para Logout (se o usuário clicar no botão aqui)
    const handleLogout = () => {
        localStorage.removeItem('authToken'); 
        window.dispatchEvent(new Event('storage')); 
        navigate('/'); 
    };


    if (loading) {
        return <div className="text-center p-8 text-xl">Carregando dados da conta...</div>;
    }

    if (!user) {
        return <div className="text-center p-8 text-red-500 text-xl">Acesso Negado.</div>;
    }


    return (
        <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-gray-800 border-b-2 pb-2">👋 Minha Conta</h1>

            <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-indigo-600 max-w-lg mx-auto">
                <h2 className="text-2xl font-semibold mb-6 text-gray-700">Detalhes do Perfil</h2>

                <div className="space-y-4">
                    <div className="border-b pb-2">
                        <span className="font-bold text-gray-600 block">Nome:</span>
                        <span className="text-indigo-600 text-lg">{user.name}</span>
                    </div>
                    
                    <div className="border-b pb-2">
                        <span className="font-bold text-gray-600 block">Email:</span>
                        <span className="text-indigo-600 text-lg">{user.email}</span>
                    </div>
                    
                    <div className="border-b pb-2">
                        <span className="font-bold text-gray-600 block">Membro Desde:</span>
                        <span className="text-indigo-600 text-lg">{user.memberSince}</span>
                    </div>
                </div>

                {/* Seção futura para Pedidos */}
                <h3 className="text-xl font-semibold mt-8 mb-4 border-t pt-4">Histórico de Pedidos (Em Breve)</h3>
                <p className="text-gray-500">
                    Sua lista de compras anteriores aparecerá aqui.
                </p>

                <button 
                    onClick={handleLogout}
                    className="w-full mt-8 bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition duration-300"
                >
                    Sair da Conta
                </button>
            </div>
        </div>
    );
};

export default Account;