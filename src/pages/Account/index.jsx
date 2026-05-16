import React from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import './index.css';

const Account = () => {
  const navigate = useNavigate();
  const username = localStorage.getItem('username') || 'User';
  const password = localStorage.getItem('password') || 'password';
  const maskedPassword = '*'.repeat(password.length);

  const onLogout = () => {
    Cookies.remove('jwt_token');
    localStorage.removeItem('username');
    localStorage.removeItem('password');
    navigate('/login', { replace: true });
  };

  return (
    <div className="account-container">
      <Header />
      <div className="account-content">
        <h1 className="account-heading">Account</h1>
        <hr className="account-hr" />
        
        <div className="account-details-section">
          <p className="detail-label">Member details</p>
          <div className="detail-value-container">
            <p className="detail-value">{username}</p>
            <p className="detail-value password-text">Password: {maskedPassword}</p>
          </div>
        </div>
        
        <hr className="account-hr" />
        
        <div className="account-details-section">
          <p className="detail-label">Plan details</p>
          <div className="detail-value-container plan-container">
            <p className="detail-value plan-name">Premium</p>
            <p className="plan-badge">Ultra HD</p>
          </div>
        </div>
        
        <hr className="account-hr" />
        
        <div className="logout-button-container">
          <button type="button" className="logout-button" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Account;
