import { useState } from 'react';

const slideStyles = {
  width: '100%',
  height: '100%',
  borderRadius: '10px',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

const buttonReset = {
  background: 'none',
  border: 'none',
  padding: 0,
  lineHeight: 1,
  textShadow: '0 0 4px rgba(0, 0, 0, 0.7)',
};

const rightArrowStyles = {
  ...buttonReset,
  position: 'absolute',
  top: '50%',
  transform: 'translate(0, -50%)',
  right: '32px',
  fontSize: '45px',
  color: '#fff',
  zIndex: 1,
  cursor: 'pointer',
};

const leftArrowStyles = {
  ...buttonReset,
  position: 'absolute',
  top: '50%',
  transform: 'translate(0, -50%)',
  left: '32px',
  fontSize: '45px',
  color: '#fff',
  zIndex: 1,
  cursor: 'pointer',
};

const sliderStyles = {
  position: 'relative',
  height: '100%',
};

const dotsContainerStyles = {
  position: 'absolute',
  bottom: '8px',
  left: 0,
  right: 0,
  display: 'flex',
  justifyContent: 'center',
};

const dotStyle = {
  ...buttonReset,
  color: '#fff',
  margin: '0 3px',
  cursor: 'pointer',
  fontSize: '20px',
};

/** Photo slider with arrows and dots. The controls are hidden when there is a single photo. */
const ImageSlider = ({ images, label }) => {
  const [selectedIndex, setCurrentIndex] = useState(0);
  // The list can become shorter when newer content is loaded.
  const currentIndex = Math.min(selectedIndex, images.length - 1);
  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };
  const goToNext = () => {
    const isLastSlide = currentIndex === images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  const goToSlide = (slideIndex) => {
    setCurrentIndex(slideIndex);
  };
  const currentSlideStyles = {
    ...slideStyles,
    backgroundImage: `url("${images[currentIndex]}")`,
  };

  return (
    <div style={sliderStyles}>
      <div role="img" aria-label={label} style={currentSlideStyles}></div>
      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Image précédente"
            onClick={goToPrevious}
            style={leftArrowStyles}
          >
            ❰
          </button>
          <button
            type="button"
            aria-label="Image suivante"
            onClick={goToNext}
            style={rightArrowStyles}
          >
            ❱
          </button>
          <div style={dotsContainerStyles}>
            {images.map((image, slideIndex) => (
              <button
                type="button"
                aria-label={`Image ${slideIndex + 1}`}
                aria-current={slideIndex === currentIndex}
                style={{ ...dotStyle, opacity: slideIndex === currentIndex ? 1 : 0.6 }}
                key={slideIndex}
                onClick={() => goToSlide(slideIndex)}
              >
                ●
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default ImageSlider;
