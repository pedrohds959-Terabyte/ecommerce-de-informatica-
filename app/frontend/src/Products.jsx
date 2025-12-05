import React, { useState, useEffect, useContext } from 'react';
import { CartContext } from './CartContext.jsx'; 
import { Search } from 'lucide-react'; 
import { Link } from 'react-router-dom'; 

const getProductImage = (id) => {
    const colors = ['4682B4', '4CAF50', 'FFC107', '9C27B0', 'E91E63']; 
    const color = colors[id % colors.length];
    return `https://via.placeholder.com/300x200/${color}/FFFFFF?text=Item+${id}`;
};


const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const { addToCart } = useContext(CartContext); 

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                // A chamada usa o Proxy do Vite, configurado para http://localhost:8000
                const response = await fetch('/api/products');
                
                if (!response.ok) {
                    throw new Error('Falha ao buscar produtos da API.');
                }
                
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error("Erro ao buscar produtos:", error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return <div className="text-center p-8 text-xl">Carregando produtos...</div>;
    }

    if (filteredProducts.length === 0 && searchTerm === '') {
        // Esta é a mensagem que você está vendo
        return <div className="text-center p-8 text-xl text-gray-500">Nenhum produto encontrado. Verifique se o Backend (porta 8000) está rodando com dados.</div>;
    }
    
    // Se há uma busca, mas não resultados:
    if (filteredProducts.length === 0) {
        return <div className="text-center p-8 text-xl text-gray-500">Nenhum produto encontrado para "{searchTerm}".</div>;
    }


    return (
        <div className="container mx-auto p-8">
            <h1 className="text-4xl font-bold mb-8 text-gray-800">Nosso Catálogo de Componentes</h1>
            
            {/* Componente de Busca */}
            <div className="mb-8 flex justify-center">
                <div className="relative w-full max-w-lg">
                    <input
                        type="text"
                        placeholder="Buscar por nome do produto..."
                        className="w-full p-4 pl-12 border-2 border-indigo-300 rounded-xl shadow-md focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition duration-300"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-500 w-5 h-5" />
                </div>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-2xl overflow-hidden transform hover:scale-[1.02] transition duration-300 border border-gray-100">
                        
                        <Link to={`/produtos/${product.id}`} className="block"> 
                            <img 
                                src={getProductImage(product.id)} 
                                alt={product.name} 
                                className="w-full h-48 object-cover border-b"
                            />
                            
                            <div className="p-6">
                                <h2 className="text-xl font-semibold mb-2 text-gray-800 hover:text-indigo-600 transition duration-300">{product.name}</h2>
                                {/* Aqui exibimos apenas o início da descrição */}
                                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{product.description.split('|')[0]}</p>
                            </div>
                        </Link>
                        
                        <div className="flex justify-between items-center p-6 pt-0">
                            <span className="text-2xl font-bold text-indigo-600">
                                R$ {product.price.toFixed(2)}
                            </span>
                            <button
                                onClick={() => addToCart(product)}
                                className="bg-indigo-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-indigo-700 transition duration-300 shadow-md"
                            >
                                Adicionar
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;