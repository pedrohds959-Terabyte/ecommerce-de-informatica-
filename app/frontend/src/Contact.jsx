// app/frontend/src/Contact.jsx

import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-indigo-700 border-b-2 pb-2 text-center">
                Entre em Contato
            </h1>

            <div className="max-w-xl mx-auto bg-white p-8 rounded-xl shadow-2xl">
                <p className="text-gray-600 mb-6 text-center">
                    Estamos prontos para ajudar com qualquer dúvida sobre nossos produtos ou seu pedido.
                </p>

                <div className="space-y-6">
                    <div className="flex items-center p-4 bg-indigo-50 rounded-lg">
                        <Mail className="text-indigo-600 mr-4" size={24} />
                        <div>
                            <p className="font-semibold text-gray-800">Email de Suporte</p>
                            <p className="text-indigo-600">suporte@soft-ecommerce.com</p>
                        </div>
                    </div>

                    <div className="flex items-center p-4 bg-indigo-50 rounded-lg">
                        <Phone className="text-indigo-600 mr-4" size={24} />
                        <div>
                            <p className="font-semibold text-gray-800">Telefone</p>
                            <p className="text-indigo-600">(XX) XXXX-XXXX</p>
                        </div>
                    </div>
                    
                    <div className="flex items-center p-4 bg-indigo-50 rounded-lg">
                        <MapPin className="text-indigo-600 mr-4" size={24} />
                        <div>
                            <p className="font-semibold text-gray-800">Endereço (Escritório Central)</p>
                            <p className="text-gray-700">Rua da Programação, 101 - Cidade Digital</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;