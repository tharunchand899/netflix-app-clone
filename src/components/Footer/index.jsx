import React from 'react';
import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa';
import { MdLanguage } from 'react-icons/md';
import './index.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content-wrapper">
        <div className="icons-container">
          <a href="https://google.com" target="_blank" rel="noreferrer" className="footer-icon-link">
            <FaGoogle className="footer-icon" />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-icon-link">
            <FaTwitter className="footer-icon" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-icon-link">
            <FaInstagram className="footer-icon" />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-icon-link">
            <FaYoutube className="footer-icon" />
          </a>
        </div>
        
        <div className="footer-links-grid">
          <ul className="footer-links-column">
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#investor-relations">Investor Relations</a></li>
            <li><a href="#privacy">Privacy</a></li>
            <li><a href="#speed-test">Speed Test</a></li>
          </ul>
          <ul className="footer-links-column">
            <li><a href="#help-centre">Help Centre</a></li>
            <li><a href="#jobs">Jobs</a></li>
            <li><a href="#cookie-preferences">Cookie Preferences</a></li>
            <li><a href="#legal-notices">Legal Notices</a></li>
          </ul>
          <ul className="footer-links-column">
            <li><a href="#account">Account</a></li>
            <li><a href="#ways-to-watch">Ways to Watch</a></li>
            <li><a href="#corporate-information">Corporate Information</a></li>
            <li><a href="#only-on-netflix">Only on Netflix</a></li>
          </ul>
          <ul className="footer-links-column">
            <li><a href="#media-centre">Media Centre</a></li>
            <li><a href="#terms-of-use">Terms of Use</a></li>
            <li><a href="#contact-us">Contact Us</a></li>
          </ul>
        </div>
        
        <div className="language-selector-container">
          <div className="language-selector">
            <MdLanguage className="globe-icon" />
            <select className="language-dropdown">
              <option value="en">English</option>
              <option value="hi">Hindi</option>
            </select>
          </div>
        </div>
        
        <p className="footer-country">Netflix India</p>
        <p className="footer-disclaimer">
          This page is protected by Google reCAPTCHA to ensure you're not a bot.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
