import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LoaderView from '../../components/LoaderView';
import FailureView from '../../components/FailureView';
import EmptySearchView from '../../components/EmptySearchView';
import MovieCard from '../../components/MovieCard';
import { apiStatusConstants } from '../../utils/constants';
import { fetchData } from '../../services/api';
import './index.css';

const Search = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [searchResults, setSearchResults] = useState([]);
  const [searchInput, setSearchInput] = useState('');

  // The assignment says "Clicking search button triggers search API"
  // So we don't automatically search on load unless searchInput is empty and we want to show nothing?
  // Let's keep it simple: initial state is empty.
  
  const getSearchResults = async () => {
    if (searchInput === '') return;
    setApiStatus(apiStatusConstants.inProgress);
    const url = `https://apis.ccbp.in/movies-app/movies-search?search=${searchInput}`;
    const { data, error } = await fetchData(url);
    
    if (data && data.results) {
      const formattedData = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        backdropPath: movie.backdrop_path,
      }));
      setSearchResults(formattedData);
      setApiStatus(apiStatusConstants.success);
    } else {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <LoaderView />;
      case apiStatusConstants.success:
        if (searchResults.length === 0) {
          return <EmptySearchView searchText={searchInput} />;
        }
        return (
          <ul className="movies-grid">
            {searchResults.map(movie => (
              <li key={movie.id} className="movie-grid-item">
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        );
      case apiStatusConstants.failure:
        return <FailureView onRetry={getSearchResults} />;
      default:
        return null;
    }
  };

  return (
    <div className="search-container">
      <Header 
        searchInput={searchInput} 
        onChangeSearchInput={setSearchInput} 
        getSearchResults={getSearchResults} 
      />
      <div className="search-content">
        {renderContent()}
      </div>
      {searchResults.length > 0 && <Footer />}
    </div>
  );
};

export default Search;
