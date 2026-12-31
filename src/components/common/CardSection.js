import React from 'react';
import ContentCard from './ContentCard';

/** Titled list of cards. `id` is the anchor the footer links to. */
const CardSection = ({ id, title, cards, className = 'projets' }) => (
  <div className={className}>
    <h1 id={id}>{title}</h1>
    <div className="projectcard">
      {cards.map((card, index) => (
        <ContentCard key={index} {...card} />
      ))}
    </div>
  </div>
);

export default CardSection;
