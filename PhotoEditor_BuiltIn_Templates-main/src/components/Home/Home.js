import React from 'react';
import './Home.css';
import Hero from "../Hero/Hero";
import Features from "../Features/Features";
import FAQ from "../FAQ/FAQ";
import { HeartIcon, CartIcon, PhoneIcon, MailIcon } from '../Icons/Icons';
import {
  NoParkingSign,
  MedicalBanner,
  SaleInstagramPost,
  PrivatePropertySign,
  BewareOfDogsSign
} from '../SVGs';

function Home() {
  // Product data with specific SVG components
  const products = [
    { id: 1, name: 'No Parking Sign', type: 'no-parking', price: '$24.99', component: NoParkingSign },
    { id: 2, name: 'Medical Services Banner', type: 'medical', price: '$49.99', component: MedicalBanner },
    { id: 3, name: 'Special Sale Post', type: 'sale', price: '$19.99', component: SaleInstagramPost },
    { id: 4, name: 'Private Property Sign', type: 'private', price: '$29.99', component: PrivatePropertySign },
    { id: 5, name: 'Beware of Dogs Sign', type: 'dogs', price: '$34.99', component: BewareOfDogsSign },
    { id: 6, name: 'Business Flyer Template', type: 'flyer', price: '$15.99', component: SaleInstagramPost },
    { id: 7, name: 'Safety Warning Sign', type: 'safety', price: '$27.99', component: BewareOfDogsSign },
    { id: 8, name: 'Promotional Banner', type: 'promo', price: '$39.99', component: MedicalBanner },
    { id: 9, name: 'Restricted Area Sign', type: 'restricted', price: '$31.99', component: PrivatePropertySign },
    { id: 10, name: 'Event Promotion', type: 'event', price: '$22.99', component: SaleInstagramPost },
    { id: 11, name: 'Parking Regulation', type: 'regulation', price: '$26.99', component: NoParkingSign },
    { id: 12, name: 'Security Notice', type: 'security', price: '$32.99', component: PrivatePropertySign },
  ];

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">Transform Your Space With Custom Signs</h1>
              <p className="hero-subtitle">Elevate your brand with eye-catching displays that leave a lasting impression</p>
              <button className="cta-button">Get Started →</button>
            </div>
            <div className="hero-visual">
              <div className="hero-grid">
                <div className="hero-box box-1">
                  <NoParkingSign />
                </div>
                <div className="hero-box box-2">
                  <MedicalBanner />
                </div>
                <div className="hero-box box-3">
                  <SaleInstagramPost />
                </div>
                <div className="hero-box box-4">
                  <BewareOfDogsSign />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="products-section">
        <div className="section-container">
          <h2 className="section-title">Popular Templates</h2>
          <div className="product-grid">
            {products.map(product => {
              const ProductComponent = product.component;
              return (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <ProductComponent />
                  </div>
                  <div className="product-info">
                    <div className="product-title">{product.name}</div>
                    <div className="product-price">{product.price}</div>
                  </div>
                  <div className="product-actions">
                    <button className="action-icon heart-icon" title="Add to favorites">
                      <HeartIcon />
                    </button>
                    <button className="action-icon cart-icon" title="Add to cart">
                      <CartIcon />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Features />
      <FAQ />
      
      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section about">
            <h3>About Us</h3>
            <p>Create stunning custom signs and banners for any purpose with our easy-to-use design tools.</p>
          </div>
          
          <div className="footer-section links">
            <h3>Quick Links</h3>
            <ul>
              <li><a href="#templates">Templates</a></li>
              <li><a href="#tutorials">Tutorials</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section contact">
            <h3>Contact Us</h3>
            <p><span className="icon"><MailIcon /></span> contact@signmaker.com</p>
            <p><span className="icon"><PhoneIcon /></span> +1 (555) 123-4567</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 SignMaker Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default Home;