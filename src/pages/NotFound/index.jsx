import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="not-found-container">
      <h1 className="not-found-heading">Lost Your Way?</h1>
      <p className="not-found-text">
        we are sorry, the page you requested could not be found <br />
        Please go back to the homepage.
      </p>
      <button 
        type="button" 
        className="go-home-button"
        onClick={() => navigate('/', { replace: true })}
      >
        Go to Home
      </button>
    </div>
  );
};

export default NotFound;
