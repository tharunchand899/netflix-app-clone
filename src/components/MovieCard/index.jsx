import React from 'react';
import { Link } from 'react-router-dom';
import { FaPlay, FaPlus, FaStar } from 'react-icons/fa';
import './index.css';

const MovieCard = ({ movie }) => {
  const fallbackRatings = [7.8, 8.2, 6.9, 7.5, 8.5, 7.1, 8.0, 7.4];
  const fallbackYears = ['2023', '2022', '2024', '2021', '2020', '2023', '2022', '2024'];
  const fallbackGenres = ['Action • Sci-Fi', 'Drama • Thriller', 'Comedy • Adventure', 'Crime • Drama', 'Action • Adventure', 'Horror • Thriller', 'Animation • Family', 'Sci-Fi • Mystery'];
  const fallbackOverview = "An immersive and gripping story filled with unexpected twists, intense drama, and spectacular visual effects that keep you on the edge of your seat.";

  const idNum = movie?.id ? Number(movie.id) : 0;
  const index = !isNaN(idNum) ? idNum % 8 : 0;

  const id = movie?.id;
  const title = movie?.title || 'Unknown Title';
  const posterPath = movie?.posterPath || movie?.poster_path;
  const overview = movie?.overview || fallbackOverview;
  const rating = movie?.rating || (movie?.vote_average ? Number(movie.vote_average).toFixed(1) : fallbackRatings[index].toString());
  const releaseYear = movie?.releaseYear || (movie?.release_date ? new Date(movie.release_date).getFullYear().toString() : fallbackYears[index]);
  const genre = movie?.genre || fallbackGenres[index];

  const handleButtonClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <Link to={`/movies/${id}`} className="movie-card-link">
      <div className="movie-card-container">
        
        {/* Image Wrapper */}
        <div className="movie-card-image-wrapper">
          <img src={posterPath} alt={title} className="movie-image" />

          {/* Desktop Hover Overlay (Hidden on Mobile, Visible on Desktop Hover) */}
          <div className="movie-card-overlay">
            <div className="overlay-content">
              <h3 className="overlay-title">{title}</h3>
              
              <div className="overlay-meta">
                <span className="meta-rating">
                  <FaStar className="star-icon" /> {rating}
                </span>
                <span className="meta-year">{releaseYear}</span>
                <span className="meta-genre">{genre}</span>
              </div>

              <p className="overlay-overview">
                {overview}
              </p>

              <div className="overlay-actions">
                <button type="button" onClick={handleButtonClick} className="movie-card-btn btn-play">
                  <FaPlay className="btn-icon" /> Play
                </button>
                <button type="button" onClick={handleButtonClick} className="movie-card-btn btn-list">
                  <FaPlus className="btn-icon" /> My List
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Bottom Info (Visible before hover on Desktop) & Mobile Full Details */}
        <div className="movie-info-bottom">
          <div className="info-main">
            <h4 className="info-title">{title}</h4>
            <div className="info-meta">
              <span className="meta-rating">
                <FaStar className="star-icon" /> {rating}
              </span>
              <span className="meta-dot">•</span>
              <span>{releaseYear}</span>
              <span className="meta-dot">•</span>
              <span className="meta-genre-bottom">{genre}</span>
            </div>
          </div>

          {/* Mobile Only Extra Details (Overview & Buttons) */}
          <div className="mobile-extra-details">
            <p className="mobile-overview">
              {overview}
            </p>
            <div className="mobile-actions">
              <button type="button" onClick={handleButtonClick} className="movie-card-btn btn-play">
                <FaPlay className="btn-icon" /> Play
              </button>
              <button type="button" onClick={handleButtonClick} className="movie-card-btn btn-list">
                <FaPlus className="btn-icon" /> My List
              </button>
            </div>
          </div>

        </div>

      </div>
    </Link>
  );
};

export default MovieCard;

