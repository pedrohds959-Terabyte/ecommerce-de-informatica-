// app/frontend/src/components/PaymentOptions.jsx

import React from 'react';
import { CreditCard, CheckCircle, Percent, Zap } from 'lucide-react';

const PaymentOptions = ({ price }) => {
    // Simulação dos métodos de pagamento e condições
    const methods = [
        {
            name: 'PIX (À Vista)',
            icon: Zap,
            condition: '10% de desconto',
            color: 'text-green-500',
            calc: price * 0.90, // 10% de desconto
            isInstallment: false
        },
        {
            name: 'Boleto Bancário',
            icon: CheckCircle,
            condition: '5% de desconto',
            color: 'text-blue-500',
            calc: price * 0.95, // 5% de desconto
            isInstallment: false
        },
        {
            name: 'Cartão de Crédito',
            icon: CreditCard,
            condition: `Em até 12x sem juros de R$ ${(price / 12).toFixed(2).replace('.', ',')}`,
            color: 'text-purple-500',
            calc: price,
            isInstallment: true
        },
    ];

    // Função auxiliar para formatar preço em Reais
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <div className="mt-8 p-6 bg-gray-50 rounded-lg shadow-inner border border-gray-200">
            <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center">
                <Percent className="w-5 h-5 mr-2 text-indigo-600" />
                Opções de Pagamento
            </h3>
            
            <ul className="space-y-4">
                {methods.map((method, index) => (
                    <li key={index} className="flex justify-between items-center p-3 bg-white rounded-lg border border-gray-100 shadow-sm transition hover:shadow-md">
                        <div className="flex items-center">
                            <method.icon className={`w-5 h-5 mr-3 ${method.color}`} />
                            <div>
                                <p className="font-semibold text-gray-900">{method.name}</p>
                                <p className="text-sm text-gray-600">{method.condition}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            {method.isInstallment ? (
                                <p className="text-sm text-gray-700">Total: {formatCurrency(method.calc)}</p>
                            ) : (
                                <>
                                    <p className={`font-bold text-lg ${method.color}`}>
                                        {formatCurrency(method.calc)}
                                    </p>
                                    <p className="text-xs text-gray-500">Valor com Desconto</p>
                                </>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PaymentOptions;