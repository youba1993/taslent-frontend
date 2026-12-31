import React from 'react';
import HeroSection from '../components/common/HeroSection';
import Famille from '../components/village/Famille';
import Histoire from '../components/village/Histoire';
import Mission from '../components/village/Mission';
import NosValeurs from '../components/village/NosValeurs';
import Reglement from '../components/village/Reglement';

const Village = () => (
  <>
    <HeroSection page="Village" size="hero-mid" />
    <NosValeurs />
    <Mission />
    <Histoire />
    <Reglement />
    <Famille />
  </>
);

export default Village;
