import React, { createContext, useState, useContext } from 'react';

// 1. Cria o Contexto
export const CartContext = createContext();

// 2. Componente Provedor
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // Função para adicionar um produto
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // Função para remover um item completamente do carrinho
  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  // Função para atualizar a quantidade de um item específico
  const updateQuantity = (id, newQuantity) => {
    setCartItems(prevItems => {
      if (newQuantity <= 0) {
        return prevItems.filter(item => item.id !== id);
      }
      return prevItems.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      );
    });
  };
  
  // ===============================================
  // NOVA FUNÇÃO: Limpa o carrinho
  // ===============================================
  const clearCart = () => {
    setCartItems([]);
  };

  const contextValue = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart, // Adicionado ao contexto
    cartCount: cartItems.reduce((total, item) => total + item.quantity, 0),
    
    getCartTotal: () => {
      return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    },
  };

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};

// 3. Hook customizado
export const useCart = () => useContext(CartContext);