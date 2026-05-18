import React, { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LoaderView from '../../components/LoaderView';
import FailureView from '../../components/FailureView';
import MovieSlider from '../../components/MovieSlider';
import { apiStatusConstants } from '../../utils/constants';
import { fetchData } from '../../services/api';
import './index.css';

const Home = () => {
  const [trendingStatus, setTrendingStatus] = useState(apiStatusConstants.initial);
  const [trendingMovies, setTrendingMovies] = useState([]);
  
  const [originalsStatus, setOriginalsStatus] = useState(apiStatusConstants.initial);
  const [originalsMovies, setOriginalsMovies] = useState([]);
  
  const [bannerMovie, setBannerMovie] = useState(null);

  useEffect(() => {
    getTrendingMovies();
    getOriginalsMovies();
  }, []);

  const formatData = (data) => {
    return data.map(movie => ({
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      backdropPath: movie.backdrop_path,
      overview: movie.overview,
    }));
  };



  const getTrendingMovies = async () => {
    setTrendingStatus(apiStatusConstants.inProgress);
    const url = 'https://apis.ccbp.in/movies-app/trending-movies';
    const { data, error } = await fetchData(url);
    if (data && data.results) {
      setTrendingMovies(formatData(data.results));
      setTrendingStatus(apiStatusConstants.success);
    } else {
      setTrendingStatus(apiStatusConstants.failure);
    }
  };

  const getOriginalsMovies = async () => {
    setOriginalsStatus(apiStatusConstants.inProgress);
    const url = 'https://apis.ccbp.in/movies-app/originals';
    const { data, error } = await fetchData(url);
    if (data && data.results) {
      const formattedData = formatData(data.results);
      setOriginalsMovies(formattedData);
      setOriginalsStatus(apiStatusConstants.success);
      
      // Random banner movie
      if (formattedData.length > 0) {
        const randomIndex = Math.floor(Math.random() * formattedData.length);
        setBannerMovie(formattedData[randomIndex]);
      }
    } else {
      setOriginalsStatus(apiStatusConstants.failure);
    }
  };

  const renderTrendingSection = () => {
    switch (trendingStatus) {
      case apiStatusConstants.inProgress:
        return <LoaderView />;
      case apiStatusConstants.success:
        return <MovieSlider movies={trendingMovies} />;
      case apiStatusConstants.failure:
        return <FailureView onRetry={getTrendingMovies} />;
      default:
        return null;
    }
  };

  const renderOriginalsSection = () => {
    switch (originalsStatus) {
      case apiStatusConstants.inProgress:
        return <LoaderView />;
      case apiStatusConstants.success:
        return <MovieSlider movies={originalsMovies} />;
      case apiStatusConstants.failure:
        return <FailureView onRetry={getOriginalsMovies} />;
      default:
        return null;
    }
  };

  return (
    <div className="home-container">
      <Header />
      
      {/* Banner Section */}
      {bannerMovie ? (
        <div 
          className="banner-section" 
          style={{ backgroundImage: `url(${bannerMovie.backdropPath})` }}
        >
          <div className="banner-content">
            <h1 className="banner-title">{bannerMovie.title}</h1>
            <h1 className="banner-overview">{bannerMovie.overview}</h1>
            <button type="button" className="play-button">Play</button>
          </div>
        </div>
      ) : (
         <div className="banner-placeholder">
           {(originalsStatus === apiStatusConstants.inProgress) && <LoaderView />}
         </div>
      )}

      <div className="home-content">
        <h1 className="section-heading">Trending Now</h1>
        {renderTrendingSection()}

        <h1 className="section-heading">Originals</h1>
        {renderOriginalsSection()}
      </div>
      
      <Footer />
    </div>
  );
};

export default Home;
