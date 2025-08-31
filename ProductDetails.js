import React from 'react';
import { Link } from 'react-router-dom'; // If using React Router for navigation
import '../style.css';

import gallery1 from '../Images/gallery-1.jpg';
import gallery2 from '../Images/gallery-2.jpg';
import gallery3 from '../Images/gallery-3.jpg';
import gallery4 from '../Images/gallery-4.jpg';

const ProductDetails = () => {
  const handleImageChange = (src) => {
    document.getElementById("productImg").src = src;
  };

  return (
    <div className="small-container single-product">
      {/* Navigation Bar */}
      <div className="navbar">
        <div className="logo">
          <Link to="/">MyStore</Link> {/* Change to your store name */}
        </div>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/shop">Shop</Link></li>
          <li><Link to="/account">Account</Link></li> {/* Account page link */}
          <li><Link to="/cart">Cart</Link></li>
        </ul>
      </div>

      <div className="row">
        <div className="col-2">
          <img src={gallery1} alt="Product" width="100%" id="productImg" />
          <div className="small-img-row">
            {[gallery1, gallery2, gallery3, gallery4].map((img, index) => (
              <div className="small-img-col" key={index}>
                <img 
                  src={img} 
                  alt={`Gallery-${index}`} 
                  className="small-img" 
                  onClick={() => handleImageChange(img)} 
                />
              </div>
            ))}
          </div>
        </div>
        <div className="col-2">
          <p>Home / T-shirt</p>
          <h1>Red Printed T-shirt by HRX</h1>
          <h4>₹179.00</h4>
          <select>
            <option>Select size</option>
            <option>XXL</option>
            <option>XL</option>
            <option>Large</option>
            <option>Medium</option>
            <option>Small</option>
          </select>
          <input type="number" defaultValue="1" />
          <a href="/" className="btn">Add To Cart</a>
          <h3>Product Details <i className="fa fa-indent"></i></h3>
          <p>Upgrade your style with HRX Men's Active T-shirt. Perfect for casual outings or workouts.</p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
