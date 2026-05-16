import React from 'react';
import failureViewLogo from '../../assets/images/failure-view-logo.png';
import './index.css';

const FailureView = ({ onRetry }) => {
  return (
    <div className="failure-container">
      <img
        src={failureViewLogo}
        alt="failure view"
        className="failure-image"
      />
      <p className="failure-text">Something went wrong. Please try again</p>
      <button type="button" className="retry-button" onClick={onRetry}>
        Try Again
      </button>
    </div>
  );
};

export default FailureView;
