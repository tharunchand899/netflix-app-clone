import React from 'react';
import Slider from 'react-slick';
import MovieCard from '../MovieCard';
import './index.css';

const MovieSlider = ({ movies }) => {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };

  const SlickSlider = Slider.default || Slider;

  return (
    <div className="slider-container">
      <SlickSlider {...settings}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </SlickSlider>
    </div>
  );
};

export default MovieSlider;
