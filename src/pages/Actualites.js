import React from 'react';
import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import HeroSection from '../components/common/HeroSection';
import NewsList from '../components/news/NewsList';
import { useContent } from '../hooks/useContent';
import { iconForLink, isWebUrl } from '../utils/links';

const Actualites = () => {
  const news = useContent('news');
  const gallery = useContent('gallery');
  const socialLinks = useContent('socialLinks').filter((link) => isWebUrl(link.url));

  return (
    <>
      <HeroSection page="Acctualite" size="hero-mid" />
      <div className="acctualite">
        <h2>
          Pour découvrir nos dernières actualités, consultez les liens situés en bas de cette page.
          Ils vous redirigeront vers nos comptes sur les réseaux sociaux.
        </h2>

        {news.length > 0 && <NewsList news={news} />}

        {gallery.length > 0 && (
          <ImageGallery
            items={gallery.map(({ image }) => ({ original: image, thumbnail: image }))}
          />
        )}

        <ul className="social-links-list">
          {socialLinks.map((link) => (
            <li key={link.url} className="social-link-item">
              <a href={link.url} target="_blank" rel="noopener noreferrer">
                <i className={iconForLink(link.url)}>{link.name}</i>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default Actualites;
