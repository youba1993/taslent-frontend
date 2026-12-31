import React from 'react';
import CardSection from '../components/common/CardSection';
import HeroSection from '../components/common/HeroSection';
import { useContent } from '../hooks/useContent';

const Clubs = () => (
  <>
    <HeroSection page="Clubs" size="hero-mid" />
    <CardSection title="Clubs" cards={useContent('clubs')} />
    <CardSection title="Associations" cards={useContent('associations')} />
  </>
);

export default Clubs;
