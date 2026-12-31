import React from 'react';
import CardSection from '../components/common/CardSection';
import HeroSection from '../components/common/HeroSection';
import { associations } from '../data/associations';
import { clubs } from '../data/clubs';

const Clubs = () => (
  <>
    <HeroSection page="Clubs" size="hero-mid" />
    <CardSection title="Clubs" cards={clubs} />
    <CardSection title="Associations" cards={associations} />
  </>
);

export default Clubs;
