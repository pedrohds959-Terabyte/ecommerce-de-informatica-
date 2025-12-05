// app/frontend/src/components/Header.jsx - CORRIGIDO

import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Home as HomeIcon } from 'lucide-react';

const Header = () => {
    // Array de links de navegação (Mudança: 'Casa' para 'Home')
    const navLinks = [
        { path: '/', name: 'Home', icon: HomeIcon }, // Apenas esta linha foi alterada
        { path: '/produtos', name: 'Produtos' },
        { path: '/sobre', name: 'Sobre' },
        { path: '/contato', name: 'Contato' },
    ];
    
    return (
        <header className="bg-gray-900 text-white shadow-lg sticky top-0 z-10">
            <div className="container mx-auto p-4 flex justify-between items-center">
                
                {/* Logo e Nome da Loja (Mantendo: 'Soft E-Commerce') */}
                <Link to="/" className="text-2xl font-extrabold text-indigo-400 hover:text-indigo-300 transition duration-300">
                    Soft E-Commerce 
                </Link>

                {/* Navegação Principal */}
                <nav className="hidden md:flex space-x-6 items-center">
                    {navLinks.map((link) => (
                        <Link 
                            key={link.path} 
                            to={link.path} 
                            className="text-gray-300 hover:text-white transition duration-200 flex items-center"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Ícones de Ação */}
                <div className="flex items-center space-x-4">
                    <Link to="/carrinho" className="text-gray-300 hover:text-indigo-400 transition duration-200 relative">
                        <ShoppingCart className="w-6 h-6" />
                        <span className="sr-only">Carrinho</span>
                        <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-red-100 transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">0</span>
                    </Link>
                    
                    <Link to="/minha-conta" className="text-gray-300 hover:text-indigo-400 transition duration-200">
                        <User className="w-6 h-6" />
                        <span className="sr-only">Minha Conta</span>
                    </Link>
                </div>
            </div>
        </header>
    );
};

export default Header;