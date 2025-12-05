// app/frontend/src/Home.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Laptop, Star } from 'lucide-react';
import ImageSlider from './components/ImageSlider.jsx'; // Novo Componente

const Home = () => {
    return (
        <div className="bg-gray-50">
            {/* 1. HERO SECTION (Seção de Boas-Vindas) */}
            <div className="bg-indigo-700 text-white py-20 mb-12">
                <div className="container mx-auto px-8">
                    <h1 className="text-5xl font-extrabold mb-4">
                        Bem-vindo à Soft E-Commerce
                    </h1>
                    <p className="text-xl mb-8 opacity-90 max-w-2xl">
                        Componentes de alta performance para sua máquina ideal.
                    </p>
                    <Link
                        to="/produtos"
                        className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-lg text-lg hover:bg-yellow-500 transition duration-300 shadow-xl inline-block transform hover:scale-105"
                    >
                        VER TODOS OS PRODUTOS
                    </Link>
                </div>
            </div>

            {/* 2. NOVO CARROSSEL DE IMAGENS */}
            <div className="container mx-auto px-8 mb-16">
                <ImageSlider />
            </div>

            {/* 3. SEÇÃO DE VANTAGENS */}
            <div className="container mx-auto px-8 py-8">
                <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">
                    POR QUE ESCOLHER NOSSOS PRODUTOS?
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    
                    {/* Vantagem 1 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-green-500 flex flex-col items-center text-center">
                        <Rocket className="w-10 h-10 text-green-500 mb-3" />
                        <h3 className="text-xl font-semibold mb-2 text-gray-900">Entrega Rápida</h3>
                        <p className="text-gray-600 mb-4">Receba seus componentes digitais instantaneamente após a compra.</p>
                        <div className="mt-auto pt-3 border-t w-full">
                            <span className="text-sm font-medium text-green-600">Tecnologia de Ponta</span>
                        </div>
                    </div>
                    
                    {/* Vantagem 2 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-indigo-500 flex flex-col items-center text-center">
                        <Laptop className="w-10 h-10 text-indigo-500 mb-3" />
                        <h3 className="text-xl font-semibold mb-2 text-gray-900">Tecnologia de Ponta</h3>
                        <p className="text-gray-600 mb-4">Trabalhamos apenas com o que há de mais moderno e eficiente.</p>
                        <div className="mt-auto pt-3 border-t w-full">
                            <span className="text-sm font-medium text-indigo-600">Qualidade Garantida</span>
                        </div>
                    </div>

                    {/* Vantagem 3 */}
                    <div className="bg-white p-6 rounded-xl shadow-lg border-t-4 border-yellow-500 flex flex-col items-center text-center">
                        <Star className="w-10 h-10 text-yellow-500 mb-3" />
                        <h3 className="text-xl font-semibold mb-2 text-gray-900">Qualidade e Suporte (24/7)</h3>
                        <p className="text-gray-600 mb-4">Produtos testados e garantidos com suporte 24/7 de nossa equipe.</p>
                        <div className="mt-auto pt-3 border-t w-full">
                            <span className="text-sm font-medium text-yellow-600">Suporte 24 Horas</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;