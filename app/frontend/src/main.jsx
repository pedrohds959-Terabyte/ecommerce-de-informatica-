// app/frontend/src/main.jsx

import './style.css'; 
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CartProvider } from './CartContext.jsx'; 

// Importa os componentes
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './Home.jsx';
import Products from './Products.jsx';
import ProductDetail from './ProductDetail.jsx'; 
import Cart from './Cart.jsx';
import Login from './Login.jsx';
import Registro from './Registro.jsx';
import Account from './Account.jsx'; 
import About from './About.jsx'; 
import Contact from './Contact.jsx'; 
import Terms from './Terms.jsx';     


const App = () => {
  return (
    <Router>
      <Header />
      <main className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/produtos/:id" element={<ProductDetail />} /> 
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/minha-conta" element={<Account />} />
          
          {/* Rotas Institucionais */}
          <Route path="/sobre" element={<About />} />
          <Route path="/contato" element={<Contact />} /> 
          <Route path="/termos" element={<Terms />} />     
        </Routes>
      </main>
      <Footer />
    </Router>
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);