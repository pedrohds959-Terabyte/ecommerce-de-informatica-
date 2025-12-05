import React, { useState } from 'react';
import { useCart } from './CartContext.jsx';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Cart = () => {
  // ADICIONADO: clearCart
  const { cartItems, cartCount, getCartTotal, removeFromCart, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();
  const [checkoutMessage, setCheckoutMessage] = useState({ type: '', text: '' });

  const formatCurrency = (value) => `R$ ${value.toFixed(2).replace('.', ',')}`;

  const handleCheckout = async () => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      setCheckoutMessage({ type: 'error', text: 'Você precisa estar logado para finalizar a compra.' });
      setTimeout(() => navigate('/login'), 2000);
      return;
    }
    
    // Não permite checkout com carrinho vazio (melhora UX)
    if (cartItems.length === 0) {
        setCheckoutMessage({ type: 'error', text: 'Seu carrinho está vazio!' });
        return;
    }


    const orderData = {
      items: cartItems.map(item => ({
        id: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      })),
      total: getCartTotal(),
    };

    // 3. Chamar a Rota Protegida no Backend
    try {
      setCheckoutMessage({ type: 'info', text: 'Processando seu pedido...' });
      
      const response = await axios.post('http://localhost:8000/api/checkout', orderData, {
        headers: {
          Authorization: `Bearer ${token}` 
        }
      });
      
      // Sucesso:
      setCheckoutMessage({ type: 'success', text: response.data.message + ' O carrinho será esvaziado.' });
      
      // ===============================================
      // CHAMADA PARA LIMPAR O CARRINHO
      // ===============================================
      clearCart();
      
    } catch (error) {
      if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        setCheckoutMessage({ type: 'error', text: 'Sua sessão expirou. Por favor, faça login novamente.' });
        localStorage.removeItem('authToken');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        setCheckoutMessage({ type: 'error', text: 'Ocorreu um erro no checkout. Tente novamente.' });
      }
      console.error('Erro no Checkout:', error);
    }
  };

  const updateItemQuantity = (id, newQuantity) => updateQuantity(id, parseInt(newQuantity));
  
  const getMessageClasses = (type) => {
    switch (type) {
      case 'success': return "bg-green-100 border-green-400 text-green-700";
      case 'error': return "bg-red-100 border-red-400 text-red-700";
      case 'info': return "bg-blue-100 border-blue-400 text-blue-700";
      default: return "";
    }
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8 border-b-2 pb-2">🛒 Seu Carrinho ({cartCount} {cartCount === 1 ? 'item' : 'itens'})</h1>

      {checkoutMessage.text && (
        <div className={`border px-4 py-3 rounded relative mb-4 ${getMessageClasses(checkoutMessage.type)}`} role="alert">
          <span className="block sm:inline">{checkoutMessage.text}</span>
        </div>
      )}

      {cartItems.length === 0 ? (
        <p className="text-xl text-gray-500">Seu carrinho está vazio. Adicione alguns produtos!</p>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Coluna dos Itens */}
          <div className="w-full lg:w-2/3 space-y-4">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md border border-gray-100">
                <div className="flex-1 min-w-[150px]">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-sm text-gray-500">{formatCurrency(item.price)}</p>
                </div>
                
                <div className="flex items-center mx-4">
                    <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) => updateItemQuantity(item.id, e.target.value)}
                        className="w-16 text-center border rounded-lg p-1 mr-2"
                    />
                </div>

                <div className="text-xl font-bold text-indigo-600 w-24 text-right">
                  {formatCurrency(item.price * item.quantity)}
                </div>
                
                <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 ml-4 transition duration-200 p-2"
                >
                    Remover
                </button>
              </div>
            ))}
          </div>

          {/* Coluna do Total/Checkout */}
          <div className="w-full lg:w-1/3 bg-gray-100 p-6 rounded-lg shadow-lg h-fit">
            <h2 className="text-2xl font-bold mb-4">Resumo da Compra</h2>
            <div className="flex justify-between text-xl font-semibold border-t pt-4 mt-4">
              <span>Total a Pagar:</span>
              <span className="text-green-600">{formatCurrency(getCartTotal())}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-lg font-bold hover:bg-indigo-700 transition duration-200"
            >
              Finalizar Compra
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;