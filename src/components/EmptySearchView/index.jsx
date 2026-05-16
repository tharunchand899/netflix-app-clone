import React from 'react';
import noSearchResultsLogo from '../../assets/images/no-search-results-logo.png';
import './index.css';

const EmptySearchView = ({ searchText }) => {
  return (
    <div className="empty-search-container">
      <img
        src={noSearchResultsLogo}
        alt="no movies"
        className="empty-search-image"
      />
      <p className="empty-search-text">
        Your search for {searchText} did not find any matches.
      </p>
    </div>
  );
};

export default EmptySearchView;
