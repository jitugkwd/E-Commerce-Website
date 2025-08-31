import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import AccountPage from './Components/AccountPage';
import HomePage from './Components/HomePage'; 
import ShopPage from './Components/ShopPage';
import Footer from './Components/Footer';
import Navbar from './Components/Navbar';
import ProductDetails from './Components/ProductDetails';
import RelatedProducts from './Components/RelatedProducts';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product" element={<ProductDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
