import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';
import { banners as defaultBanners } from '../../data/banners';
import { useContent } from '../../hooks/useContent';

/**
 * Banner at the top of a page.
 * `page` identifies the banner (see data/banners.js); `size` is "hero" (home page) or "hero-mid".
 */
const HeroSection = ({ page, size }) => {
  const published = useContent('banners').find((item) => item.page === page);
  // The dashboard edits the texts and the photo; the button stays as defined in the code.
  const banner = { ...defaultBanners.find((item) => item.page === page), ...published };

  return (
    <div className={size}>
      <img alt="HeroImg" src={banner.image} />

      <div className="hero-text">
        <h1>{banner.header}</h1>
        <p>{banner.text}</p>
        {banner.button && (
          <Link className="show" to="/village">
            {banner.button}
          </Link>
        )}
      </div>
      <div className="bottom-arrow"></div>
    </div>
  );
};

export default HeroSection;
