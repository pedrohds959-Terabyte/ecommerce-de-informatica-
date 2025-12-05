// app/frontend/src/ProductDetail.jsx - ATUALIZADO com Opções de Pagamento

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ShoppingCart, Zap, Package, Shield, Truck, BarChart2 } from 'lucide-react';
import PaymentOptions from './components/PaymentOptions.jsx'; // NOVO COMPONENTE

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${id}`);
                if (!response.ok) {
                    throw new Error('Produto não encontrado.');
                }
                const data = await response.json();
                setProduct(data);
                
                // Define a primeira imagem da lista como a selecionada
                const imagesArray = data.images ? data.images.split('|') : [];
                if (imagesArray.length > 0) {
                    setSelectedImage(imagesArray[0]);
                } else {
                    setSelectedImage('https://via.placeholder.com/600x400?text=Sem+Imagem');
                }

                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div className="text-center p-8">Carregando detalhes do produto...</div>;
    if (error) return <div className="text-center p-8 text-red-500">Erro: {error}</div>;
    if (!product) return <div className="text-center p-8">Produto não disponível.</div>;

    // Processamento das imagens
    const imagesArray = product.images ? product.images.split('|') : [];
    
    // Processamento das especificações
    const specs = product.specifications ? product.specifications.split('|').map(s => s.trim().split(':')) : [];
    
    // Formatação de Preço
    const formatCurrency = (value) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    return (
        <div className="container mx-auto p-8">
            <h1 className="text-3xl font-extrabold mb-8 text-gray-900 border-b pb-2">
                {product.name}
            </h1>

            <div className="grid md:grid-cols-3 gap-12">
                
                {/* COLUNA 1: GALERIA DE IMAGENS */}
                <div className="md:col-span-2">
                    <div className="bg-white p-4 rounded-xl shadow-lg">
                        <img 
                            src={selectedImage} 
                            alt={product.name} 
                            className="w-full h-auto max-h-96 object-contain rounded-lg mb-4 border border-gray-200"
                        />
                        
                        {/* Thumbnails */}
                        <div className="flex space-x-3 overflow-x-auto pb-2">
                            {imagesArray.map((imgUrl, index) => (
                                <img
                                    key={index}
                                    src={imgUrl}
                                    alt={`Miniatura ${index + 1}`}
                                    className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 transition-all duration-300 ${
                                        selectedImage === imgUrl ? 'border-indigo-500 shadow-md' : 'border-gray-200 hover:border-indigo-300'
                                    }`}
                                    onClick={() => setSelectedImage(imgUrl)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* SEÇÃO 2: DETALHES TÉCNICOS/ESPECIFICAÇÕES */}
                    <div className="mt-12">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center">
                            <BarChart2 className="w-6 h-6 mr-2 text-indigo-600" />
                            Especificações Técnicas
                        </h2>
                        <div className="bg-white p-6 rounded-xl shadow-lg">
                            <table className="min-w-full divide-y divide-gray-200">
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {specs.map((spec, index) => (
                                        <tr key={index} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-500 w-1/3">
                                                {spec[0]}
                                            </td>
                                            <td className="px-4 py-3 whitespace-pre-wrap text-sm text-gray-900">
                                                {spec[1]}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* COLUNA 3: PREÇO, COMPRA E PROMOÇÃO */}
                <div className="md:col-span-1">
                    
                    {/* Bloco de Preço e Compra */}
                    <div className="bg-white p-6 rounded-xl shadow-2xl sticky top-24">
                        <p className="text-sm font-semibold text-gray-500 mb-2">
                            SKU: {product.sku || 'N/A'}
                        </p>
                        
                        {/* Preço Principal */}
                        <p className="text-4xl font-extrabold text-indigo-600 mb-4">
                            {formatCurrency(product.price)}
                        </p>

                        <div className="flex items-center text-green-600 mb-6">
                            <CheckCircle className="w-5 h-5 mr-2" />
                            <span className="font-semibold">Produto em estoque!</span>
                        </div>
                        
                        {/* Botão de Compra */}
                        <button
                            className="w-full bg-green-600 text-white font-bold py-3 rounded-lg flex items-center justify-center hover:bg-green-700 transition duration-300 shadow-md"
                        >
                            <ShoppingCart className="w-5 h-5 mr-2" />
                            Adicionar ao Carrinho
                        </button>
                        
                        {/* NOVO: OPÇÕES DE PAGAMENTO */}
                        <PaymentOptions price={product.price} /> 
                        
                        {/* Vantagens de Compra */}
                        <div className="mt-6 space-y-3 text-sm text-gray-700">
                            <div className="flex items-center">
                                <Truck className="w-4 h-4 mr-2 text-indigo-500" />
                                Frete Rápido para todo o Brasil.
                            </div>
                            <div className="flex items-center">
                                <Shield className="w-4 h-4 mr-2 text-indigo-500" />
                                12 meses de Garantia de Fábrica.
                            </div>
                            <div className="flex items-center">
                                <Package className="w-4 h-4 mr-2 text-indigo-500" />
                                Embalagem segura e discreta.
                            </div>
                        </div>
                    </div>
                    
                    {/* Bloco Promocional (Seção que você pediu) */}
                    <div className="bg-gray-900 text-white p-6 mt-8 rounded-xl shadow-lg border-l-4 border-yellow-400">
                        <h3 className="text-2xl font-bold mb-3 text-yellow-400">
                            Família {product.family || 'GPU'}
                        </h3>
                        <p className="text-sm leading-relaxed opacity-90">
                            Adquira a performance máxima. Componente essencial para jogos e tarefas pesadas de renderização.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;