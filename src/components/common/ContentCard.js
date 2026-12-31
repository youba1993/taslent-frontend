import React from 'react';
import './ContentCard.css';
import { isWebUrl } from '../../utils/links';
import ImageSlider from './ImageSlider';

/** Card with a photo slider, used for clubs, associations, projects and traditions. */
const ContentCard = ({ images, heading, text, link }) => (
  <div className="p-card">
    <div className="project-image">
      {images.length > 0 && <ImageSlider images={images} label={heading} />}
    </div>

    <h4>{heading}</h4>
    <p>{text}</p>
    {isWebUrl(link) && (
      <a href={link} target="_blank" rel="noopener noreferrer">
        Voir la page
      </a>
    )}
  </div>
);

export default ContentCard;
