import React from 'react';
import { Heart } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <p className="footer-text">
            © {currentYear} Yevhenii Kravchuk. All rights reserved.
          </p>
        </div>
        
        <div className="footer-center">
          <p className="footer-made-with">
            Made with <Heart className="heart-icon" size={16} /> using React & Three.js
          </p>
        </div>
        
        <div className="footer-right">
          <a href="#" className="footer-link">Privacy</a>
          <span className="footer-divider">•</span>
          <a href="#" className="footer-link">Terms</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
