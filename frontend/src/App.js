import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Notification from './components/Notification';
import Home from './pages/Home';
// import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import Sell from './pages/Sell';
import './App.css';

function App() {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
  };

  const hideNotification = () => {
    setNotification(null);
  };

  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <div className="App">
            <Header />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                {/* <Route path="/products" element={<Products />} /> */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/sell" element={<Sell />} />
              </Routes>
            </main>
            <Notification 
              notification={notification}
              onClose={hideNotification}
            />
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;