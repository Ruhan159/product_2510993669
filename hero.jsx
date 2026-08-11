import React from 'react';
import './App.css';

const products = [
  { id: 1, category: 'Electronics', title: 'Product 1', price: '$10' },
  { id: 2, category: 'Home', title: 'Product 2', price: '$20' },
  { id: 3, category: 'Garden', title: 'Product 3', price: '$30' },
];

export default function App() {
  return (
    <div className="page-wrapper">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">ShopEasy</div>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="btn btn-primary">Login</button>
      </nav>

      {/* Main Content Area */}
      <main className="container">
        {/* Hero Section */}
        <section className="hero-section">
          <div className="hero-text">
            <h1>Find products you love</h1>
            <p>Discover our latest products at amazing prices!</p>
            <button className="btn btn-primary">Shop Now</button>
          </div>

          <div className="hero-illustration">
            <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Top Layer */}
              <polygon points="100,20 160,50 100,80 40,50" fill="#e0e7ff" stroke="#a5b4fc" strokeWidth="2" />
              <polygon points="40,50 100,80 100,100 40,70" fill="#c7d2fe" stroke="#a5b4fc" strokeWidth="2" />
              <polygon points="100,80 160,50 160,70 100,100" fill="#a5b4fc" stroke="#a5b4fc" strokeWidth="2" />

              {/* Bottom Layer */}
              <polygon points="100,100 160,130 100,160 40,130" fill="#6366f1" stroke="#4338ca" strokeWidth="2" />
              <polygon points="40,130 100,160 100,180 40,150" fill="#4f46e5" stroke="#4338ca" strokeWidth="2" />
              <polygon points="100,160 160,130 160,150 100,180" fill="#4338ca" stroke="#4338ca" strokeWidth="2" />
            </svg>
          </div>
        </section>

        {/* Product Cards Grid */}
        <section className="product-grid">
          {products.map((product) => (
            <div key={product.id} className="product-card">
              <span className="product-category">{product.category}</span>
              <h3 className="product-title">{product.title}</h3>
              <div className="product-price">{product.price}</div>
              <button className="btn btn-primary">Buy Now</button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );}

  export default ;