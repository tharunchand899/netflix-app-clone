import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LoaderView from '../../components/LoaderView';
import FailureView from '../../components/FailureView';
import MovieCard from '../../components/MovieCard';
import { apiStatusConstants } from '../../utils/constants';
import { fetchData } from '../../services/api';
import './index.css';

const Popular = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [popularMovies, setPopularMovies] = useState([]);

  useEffect(() => {
    getPopularMovies();
  }, []);

  const getPopularMovies = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const url = 'https://apis.ccbp.in/movies-app/popular-movies';
    const { data, error } = await fetchData(url);
    
    if (data && data.results) {
      const formattedData = data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        posterPath: movie.poster_path,
        backdropPath: movie.backdrop_path,
      }));
      setPopularMovies(formattedData);
      setApiStatus(apiStatusConstants.success);
    } else {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const renderMoviesGrid = () => {
    return (
      <ul className="movies-grid">
        {popularMovies.map(movie => (
          <li key={movie.id} className="movie-grid-item">
            <MovieCard movie={movie} />
          </li>
        ))}
      </ul>
    );
  };

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <LoaderView />;
      case apiStatusConstants.success:
        return renderMoviesGrid();
      case apiStatusConstants.failure:
        return <FailureView onRetry={getPopularMovies} />;
      default:
        return null;
    }
  };

  return (
    <div className="popular-container">
      <Header />
      <div className="popular-content">
        {renderContent()}
      </div>
      <Footer />
    </div>
  );
};

export default Popular;
