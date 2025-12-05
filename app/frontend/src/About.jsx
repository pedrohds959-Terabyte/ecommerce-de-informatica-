// app/frontend/src/About.jsx

import React from 'react';
import { Award, Zap, Cpu } from 'lucide-react';

const About = () => {
    return (
        <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-indigo-700 border-b-2 pb-2 text-center">
                Sobre a Soft E-Commerce
            </h1>

            <div className="max-w-4xl mx-auto bg-white p-10 rounded-xl shadow-2xl">
                
                {/* Parágrafo Principal */}
                <p className="text-gray-700 text-lg leading-relaxed mb-6 border-l-4 border-indigo-500 pl-4">
                    Inaugurada em **2023**, a **Soft Informática Componentes** deu seus primeiros passos no mercado através de 
                    vendas puramente digitais, atendendo inicialmente apenas a cidade de Curitiba e seus arredores. 
                    Hoje, a empresa está em **franco processo de expansão**, levando seus produtos e serviços para clientes 
                    em **todo o território nacional**. 
                </p>

                {/* Destaque */}
                <div className="grid md:grid-cols-3 gap-6 my-8">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Zap className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                        <p className="font-semibold text-gray-800">Foco em Hardwares</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Cpu className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                        <p className="font-semibold text-gray-800">Especialização em Placas de Vídeo (GPUs)</p>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <Award className="w-8 h-8 text-indigo-600 mx-auto mb-2" />
                        <p className="font-semibold text-gray-800">Preços Mais Atrativos do Mercado</p>
                    </div>
                </div>

                {/* Continuação */}
                <p className="text-gray-700 text-lg leading-relaxed mt-6">
                    Seu principal foco de vendas é no **segmento de hardwares**, com uma especialização notável em unidades de processamento 
                    gráfico (placas de vídeo), se destacando por oferecer os **preços mais atrativos do mercado**. Nossa missão é fornecer 
                    componentes de alta performance com a melhor experiência de compra online.
                </p>

            </div>
        </div>
    );
};

export default About;