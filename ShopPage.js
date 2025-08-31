import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'; 
import './ShopPage.css'; 

function ShopPage() {
   
    const [products, setProducts] = useState([]);

    
    useEffect(() => {
        
        const fetchProducts = async () => {
            const response = [
                { id: 1, name: 'T-shirt', price: 19.99, image: 'https://via.placeholder.com/300' },
                { id: 2, name: 'Jeans', price: 49.99, image: 'https://via.placeholder.com/300' },
                { id: 3, name: 'Jacket', price: 79.99, image: 'https://via.placeholder.com/300' },
                { id: 4, name: 'Shoes', price: 59.99, image: 'https://via.placeholder.com/300' },
            ];
            setProducts(response);
        };
        fetchProducts();
    }, []);

    return (
        <div className="shop-page">
            <div className="navbar">
                <div className="logo">
                    <Link to="/">MyStore</Link>
                </div>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/account">Account</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                </ul>
            </div>

            {/* Shop Title */}
            <div className="shop-title">
                <h1>Our Products</h1>
                <p>Browse through our amazing collection</p>
            </div>

        
            <div className="filters">
                <button>All Products</button>
                <button>Clothing</button>
                <button>Footwear</button>
            </div>

            
            <div className="product-grid">
                {products.map(product => (
                    <div className="product" key={product.id}>
                        <img src={product.image} alt={product.name} />
                        <h3>{product.name}</h3>
                        <p>${product.price}</p>
                        <Link to={`/product/${product.id}`} className="btn">View Details</Link>
                    </div>
                ))}
            </div>

            
            <footer>
                <p>&copy; 2024 MyStore. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default ShopPage;
