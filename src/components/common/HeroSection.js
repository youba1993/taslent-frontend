import React from 'react';
import { Link } from 'react-router-dom';
import './HeroSection.css';
import { banners } from '../../data/banners';

/**
 * Banner at the top of a page.
 * `page` selects the entry of data/banners.js; `size` is "hero" (home page) or "hero-mid".
 */
const HeroSection = ({ page, size }) => {
  const banner = banners.find((item) => item.page === page);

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
