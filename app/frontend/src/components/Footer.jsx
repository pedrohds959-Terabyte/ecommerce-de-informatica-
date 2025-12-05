// app/frontend/src/components/Footer.jsx - CORRIGIDO

import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-gray-300 mt-12 pt-10 pb-6 border-t border-indigo-600">
            <div className="container mx-auto px-4">
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b pb-8 border-gray-700">
                    
                    {/* Coluna 1: Logo e Descrição (Mantendo: 'Soft E-Commerce') */}
                    <div>
                        <Link to="/" className="text-2xl font-extrabold text-indigo-400 hover:text-indigo-300 transition duration-300">
                            Soft E-Commerce 
                        </Link>
                        <p className="mt-4 text-sm max-w-[200px]">
                            Sua melhor loja online para componentes de alta performance. Qualidade e velocidade garantidas.
                        </p>
                    </div>

                    {/* Coluna 2: Navegação Institucional */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Institucional</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/sobre" className="hover:text-white transition duration-200">Sobre Nós</Link>
                            </li>
                            <li>
                                <Link to="/contato" className="hover:text-white transition duration-200">Fale Conosco</Link>
                            </li>
                            <li>
                                <Link to="/termos" className="hover:text-white transition duration-200">Termos de Uso</Link>
                            </li>
                        </ul>
                    </div>

                    {/* Coluna 3: Ajuda e Suporte */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Ajuda</h3>
                        <ul className="space-y-2">
                            <li><Link to="/minha-conta" className="hover:text-white transition duration-200">Minha Conta</Link></li>
                            <li><Link to="/carrinho" className="hover:text-white transition duration-200">Status do Pedido</Link></li>
                            <li><Link to="/faq" className="hover:text-white transition duration-200">FAQ (Em breve)</Link></li>
                        </ul>
                    </div>

                    {/* Coluna 4: Contato Rápido */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Contato</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2 text-indigo-400" />
                                <span>contato@soft-ecommerce.com (Aguardando Texto)</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="w-4 h-4 mr-2 text-indigo-400" />
                                <span>(41) 9 XXXX-XXXX (Aguardando Número)</span>
                            </div>
                            <div className="flex items-start">
                                <MapPin className="w-4 h-4 mr-2 text-indigo-400 mt-1 flex-shrink-0" />
                                <span>
                                    Av. Dr. Vítor do Amaral - Centro, <br/>
                                    Araucária - PR, 83702-040
                                </span>
                            </div>
                        </div>
                    </div>

                </div>

                {/* Direitos Autorais (Mantendo: 'Soft E-Commerce') */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    &copy; {new Date().getFullYear()} Soft E-Commerce. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;