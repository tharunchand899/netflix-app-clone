import React from 'react';
import { Link } from 'react-router-dom';
import './index.css';

const MovieCard = ({ movie }) => {
  const { id, title, posterPath } = movie;

  return (
    <Link to={`/movies/${id}`} className="movie-card-link">
      <div className="movie-card">
        <img src={posterPath} alt={title} className="movie-image" />
      </div>
    </Link>
  );
};

export default MovieCard;


