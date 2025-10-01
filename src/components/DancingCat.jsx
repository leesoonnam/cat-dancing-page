import { useState } from 'react';
import catImage from '../assets/images/cat.svg';
import './DancingCat.css';

const DancingCat = () => {
  const [isPlaying, setIsPlaying] = useState(true);

  const toggleAnimation = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="dancing-cat-container">
      <div className={`cat-wrapper ${isPlaying ? 'dancing' : 'paused'}`}>
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
      </div>

      <button
        className="control-button"
        onClick={toggleAnimation}
        aria-label={isPlaying ? 'Stop animation' : 'Start animation'}
      >
        {isPlaying ? '⏸️ 멈추기' : '▶️ 시작하기'}
      </button>
    </div>
  );
};

export default DancingCat;
