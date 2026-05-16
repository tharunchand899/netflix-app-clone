import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { HiOutlineSearch } from 'react-icons/hi';
import { FiMenu, FiX } from 'react-icons/fi';
import moviesLogo from '../../assets/images/movies-logo.png';
import './index.css';

const Header = ({ searchInput, onChangeSearchInput, getSearchResults }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);

  const username = localStorage.getItem('username') || 'User';
  const initial = username.charAt(0).toUpperCase();

  const toggleMenu = () => {
    setShowMenu((prev) => !prev);
  };

  const getActivePath = (path) => {
    return location.pathname === path ? 'active-link' : '';
  };

  return (
    <nav className="header-container">
      <div className="header-content">
        <div className="logo-and-nav">
          <Link to="/">
            <img
              src={moviesLogo}
              alt="website logo"
              className="website-logo"
            />
          </Link>
          <ul className="nav-items desktop-nav">
            <li>
              <Link to="/" className={`nav-link ${getActivePath('/')}`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/popular" className={`nav-link ${getActivePath('/popular')}`}>
                Popular
              </Link>
            </li>
          </ul>
        </div>
        
        <div className="search-and-profile">
          {location.pathname === '/search' ? (
            <div className="search-input-container">
              <input
                type="text"
                className="search-input"
                placeholder="Search"
                value={searchInput}
                onChange={(e) => onChangeSearchInput && onChangeSearchInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && getSearchResults) {
                    getSearchResults();
                  }
                }}
              />
              <button
                type="button"
                className="search-button-in-input"
                onClick={() => getSearchResults && getSearchResults()}
              >
                <HiOutlineSearch className="search-icon" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="icon-button"
              onClick={() => navigate('/search')}
            >
              <HiOutlineSearch className="search-icon" />
            </button>
          )}
          
          <button type="button" className="icon-button avatar-button" onClick={() => navigate('/account')}>
            <div className="avatar-initial">{initial}</div>
          </button>
          
          {/* Mobile menu toggle button */}
          <button type="button" className="mobile-menu-btn" onClick={toggleMenu}>
             <FiMenu className="menu-icon" />
          </button>
        </div>
      </div>
      
      {/* Mobile Nav */}
      <div className={`mobile-nav-container ${showMenu ? 'open' : ''}`}>
        <div className="mobile-nav-top">
          <button type="button" className="close-btn" onClick={toggleMenu}>
            <FiX className="close-icon" />
          </button>
        </div>
        <ul className="mobile-nav-items">
          <li>
            <Link to="/" className={`mobile-nav-link ${getActivePath('/')}`} onClick={toggleMenu}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/popular" className={`mobile-nav-link ${getActivePath('/popular')}`} onClick={toggleMenu}>
              Popular
            </Link>
          </li>
          <li>
            <Link to="/account" className={`mobile-nav-link ${getActivePath('/account')}`} onClick={toggleMenu}>
              Account
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Header;
