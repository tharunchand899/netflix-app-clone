import React from 'react';
import { BeatLoader } from 'react-spinners';
import './index.css';

const LoaderView = () => {
  return (
    <div className="loader-container">
      <BeatLoader color="#E50914" size={15} />
    </div>
  );
};

export default LoaderView;
