import React from 'react';
import '../style.css';

const products = [
  { img: 'product-9.jpg', title: 'Gray Analog Watch', price: 130 },
  { img: 'product-10.jpg', title: 'Black Shoes', price: 299 },
  { img: 'product-11.jpg', title: 'Gray & White Casual Shoes', price: 399 },
  { img: 'product-12.jpg', title: 'Track Pant', price: 245 },
];

const RelatedProducts = () => (
  <div className="small-container">
    <div className="row row-2">
      <h2>Related Products</h2>
      <p>View More</p>
    </div>
    <div className="row">
      {products.map((product, index) => (
        <div className="col-4" key={index}>
          <img src={`Images/${product.img}`} alt={product.title} />
          <h4>{product.title}</h4>
          <p>₹{product.price}</p>
        </div>
      ))}
    </div>
  </div>
);

export default RelatedProducts;
