import CanvaClone from './components/CanvaClone/CanvaClone';
import Home from './components/Home/Home';
import React from 'react';
import logo from './logo.png';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import './App.css';

function NavBar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navigate = require('react-router-dom').useNavigate(); // Add this line

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleDesignToolClick = () => {
    navigate('/editor');
    closeMobileMenu();
  };

  return (
    <>
      <nav className="main-navigation">
        <div className="nav-container">
          <div className="logo">
            <div className='logo-icon'> 
              V
              {/* <img src={logo}></img> */}
            </div>
            <span className="logo-text">VIETAd</span>
          </div>

          <div className="search-bar">
            <input type="text" placeholder="Search for products or templates" />
          </div>

          <div className="nav-right">
            <button className="design-tool-btn" onClick={handleDesignToolClick}>Design Tool</button>
            <button className="wishlist-btn">❤️ Wishlist</button>
            <button className="cart-btn" style={{color: 'white'}}>
              🛒
              <span className="cart-badge">0</span>
            </button>
            <div className="user-menu">
              <span className="user-name">Raza</span>
              <button className="user-avatar">👤</button>
              <span className="dropdown-arrow">▼</span>
            </div>
          </div>

          <button 
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
          >
            ☰
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        onClick={closeMobileMenu}
      ></div>

      {/* Mobile Menu Sidebar */}
      <div className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-search-bar">
          <input type="text" placeholder="Search for products or templates" />
        </div>
        <div className="mobile-nav-actions">
          <button className="design-tool-btn" onClick={handleDesignToolClick}>Design Tool</button>
          <button className="wishlist-btn">❤️ Wishlist</button>
          <button className="cart-btn">
            🛒 Cart
            <span className="cart-badge">0</span>
          </button>
          <div className="user-menu">
            <span className="user-name">Raza</span>
            <button className="user-avatar">👤</button>
          </div>
        </div>
      </div>
      
      <nav className="category-navigation">
        <div className="category-links">
          <Link to="/" className="category-link">All Products</Link>
          <Link to="/" className="category-link">Rigid Signs</Link>
          <Link to="/" className="category-link">Banners & Displays</Link>
          <Link to="/" className="category-link">Decals & Magnets</Link>
          <Link to="/" className="category-link">Trade Shows & Events</Link>
          <Link to="/" className="category-link">Office Signs</Link>
          <Link to="/" className="category-link">Outdoor Signs</Link>
          <Link to="/" className="category-link">Photo & Decor</Link>
          <Link to="/" className="category-link">Wedding & Parties</Link>
        </div>
      </nav>
    </>
  );
}

function AppContent() {
  return (
    <>
      <NavBar />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/editor" element={<CanvaClone />} />
        </Routes>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <AppContent />

      </div>
    </Router>
  );
}

export default App;
