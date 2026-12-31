import React from 'react';
import CardSection from '../components/common/CardSection';
import HeroSection from '../components/common/HeroSection';
import Assemblees from '../components/localLife/Assemblees';
import '../components/localLife/Traditions.css';
import { useContent } from '../hooks/useContent';

const VieLocale = () => (
  <>
    <HeroSection page="VieLocal" size="hero-mid" />
    <Assemblees />
    <CardSection id="Projetsv" title="Nos Projets" cards={useContent('projects')} />
    <CardSection
      id="Traditionsv"
      title="Nos Traditions et Festivités"
      cards={useContent('traditions')}
      className="tradition"
    />
  </>
);

export default VieLocale;
