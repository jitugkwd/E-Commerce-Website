import React from 'react';
import { Link } from 'react-router-dom';  // For navigation links
import './HomePage.css'; // Assuming you will create this CSS file for styling

function HomePage() {
    return (
        <div className="home-page">
            {/* Navigation Bar */}
            <div className="navbar">
                <div className="logo">
                    <Link to="/">MyStore</Link>  {/* Change to your store name */}
                </div>
                <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/shop">Shop</Link></li>
                    <li><Link to="/account">Account</Link></li>
                    <li><Link to="/cart">Cart</Link></li>
                </ul>
            </div>

            {/* Hero Section */}
            <div className="hero-section">
                <h1>Welcome to MyStore!</h1>
                <p>Shop the best products with great discounts!</p>
                <Link to="/shop" className="btn">Start Shopping</Link>
            </div>

            {/* Featured Products Section */}
            <div className="featured-products">
                <h2>Featured Products</h2>
                <div className="product-grid">
                    <div className="product">
                        <img src="https://via.placeholder.com/300" alt="Product 1" />
                        <h3>Product 1</h3>
                        <p>$25.00</p>
                        <Link to="/product/1" className="btn">View Product</Link>
                    </div>
                    <div className="product">
                        <img src="https://via.placeholder.com/300" alt="Product 2" />
                        <h3>Product 2</h3>
                        <p>$45.00</p>
                        <Link to="/product/2" className="btn">View Product</Link>
                    </div>
                    <div className="product">
                        <img src="https://via.placeholder.com/300" alt="Product 3" />
                        <h3>Product 3</h3>
                        <p>$30.00</p>
                        <Link to="/product/3" className="btn">View Product</Link>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer>
                <p>&copy; 2024 MyStore. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default HomePage;
