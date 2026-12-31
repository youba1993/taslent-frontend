import React from 'react';
import { Outlet } from 'react-router-dom';
import BackToTopButton from './BackToTopButton';
import Footer from './Footer';
import Navbar from './Navbar';
import ScrollManager from './ScrollManager';

/** Frame shared by all public pages: menu, page content and footer. */
const PublicLayout = () => (
  <div className="App">
    <ScrollManager />
    <Navbar />
    <Outlet />
    <BackToTopButton />
    <Footer />
  </div>
);

export default PublicLayout;
