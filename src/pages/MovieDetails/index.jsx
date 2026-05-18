import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { format } from 'date-fns';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import LoaderView from '../../components/LoaderView';
import FailureView from '../../components/FailureView';
import MovieCard from '../../components/MovieCard';
import { apiStatusConstants } from '../../utils/constants';
import { fetchData } from '../../services/api';
import './index.css';

const MovieDetails = () => {
  const { id } = useParams();
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [movieDetails, setMovieDetails] = useState({});

  useEffect(() => {
    getMovieDetails();
    // eslint-disable-next-line
  }, [id]);

  const getMovieDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const url = `https://apis.ccbp.in/movies-app/movies/${id}`;
    const { data, error } = await fetchData(url);
    
    if (data && data.movie_details) {
      const formattedData = {
        id: data.movie_details.id,
        title: data.movie_details.title,
        posterPath: data.movie_details.poster_path,
        backdropPath: data.movie_details.backdrop_path,
        overview: data.movie_details.overview,
        runtime: data.movie_details.runtime,
        releaseDate: data.movie_details.release_date,
        adult: data.movie_details.adult,
        budget: data.movie_details.budget,
        rating: data.movie_details.vote_average,
        voteCount: data.movie_details.vote_count,
        genres: data.movie_details.genres.map(genre => ({
          id: genre.id,
          name: genre.name,
        })),
        spokenLanguages: data.movie_details.spoken_languages.map(lang => ({
          id: lang.id,
          englishName: lang.english_name,
        })),
        similarMovies: data.movie_details.similar_movies.map(movie => ({
          id: movie.id,
          title: movie.title,
          posterPath: movie.poster_path,
          backdropPath: movie.backdrop_path,
        })),
      };
      setMovieDetails(formattedData);
      setApiStatus(apiStatusConstants.success);
    } else {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const renderSuccessView = () => {
    const {
      title,
      backdropPath,
      overview,
      runtime,
      releaseDate,
      adult,
      budget,
      rating,
      voteCount,
      genres,
      spokenLanguages,
      similarMovies,
    } = movieDetails;

    const runtimeHours = Math.floor(runtime / 60);
    const runtimeMinutes = runtime % 60;
    const formattedDate = releaseDate ? format(new Date(releaseDate), 'do MMMM yyyy') : '';

    return (
      <>
        <div 
          className="movie-banner" 
          style={{ backgroundImage: `url(${backdropPath})` }}
        >
          <div className="movie-banner-content">
            <h1 className="movie-title">{title}</h1>
            <div className="movie-meta">
              <p className="movie-runtime">{runtimeHours}h {runtimeMinutes}m</p>
              <p className="movie-cert">{adult ? 'A' : 'U/A'}</p>
              <p className="movie-year">{releaseDate ? new Date(releaseDate).getFullYear() : ''}</p>
            </div>
            <p className="movie-overview">{overview}</p>
            <button type="button" className="play-button">Play</button>
          </div>
        </div>

        <div className="movie-details-info">
          <div className="info-column">
            <h1 className="info-heading">Genres</h1>
            <ul className="info-list">
              {genres?.map(genre => <li key={genre.id}>{genre.name}</li>)}
            </ul>
          </div>
          <div className="info-column">
            <h1 className="info-heading">Audio Available</h1>
            <ul className="info-list">
              {spokenLanguages?.map(lang => <li key={lang.id}>{lang.englishName}</li>)}
            </ul>
          </div>
          <div className="info-column">
            <h1 className="info-heading">Rating Count</h1>
            <p className="info-text">{voteCount}</p>
            <h1 className="info-heading">Rating Average</h1>
            <p className="info-text">{rating}</p>
          </div>
          <div className="info-column">
            <h1 className="info-heading">Budget</h1>
            <p className="info-text">{budget}</p>
            <h1 className="info-heading">Release Date</h1>
            <p className="info-text">{formattedDate}</p>
          </div>
        </div>

        <div className="similar-movies-container">
          <h1 className="similar-heading">More like this</h1>
          <ul className="similar-movies-grid">
            {similarMovies?.map(movie => (
              <li key={movie.id} className="similar-movie-item">
                <MovieCard movie={movie} />
              </li>
            ))}
          </ul>
        </div>
      </>
    );
  };

  const renderContent = () => {
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return <div className="loader-wrapper"><LoaderView /></div>;
      case apiStatusConstants.success:
        return renderSuccessView();
      case apiStatusConstants.failure:
        return <div className="failure-wrapper"><FailureView onRetry={getMovieDetails} /></div>;
      default:
        return null;
    }
  };

  return (
    <div className="movie-details-container">
      <Header />
      {renderContent()}
      <Footer />
    </div>
  );
};

export default MovieDetails;
