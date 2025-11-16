import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Quora from '../components/Quora';
import QuoraHeader from '../components/QuoraHeader';
import StoryView from './StoryView';
import CreateStory from './CreateStory';
import About from "./About";
import HeroSection from '../HeroSection';
import SideBarPage from './SideBarPage';
import ScrollToTop from '../components/ScrollToTop';
import Login from '../components/auth/Login';
import Register from '../components/auth/Register';

// Layout Component to manage header visibility
const Layout = ({ children }) => {
  const location = useLocation(); // Get current location

  // Check if the current path is login or register, then hide the header
  const shouldHideHeader = location.pathname === '/login' || location.pathname === '/register';

  return (
    <div>
      {/* Conditionally render QuoraHeader */}
      {!shouldHideHeader && <QuoraHeader />}
      {children}
    </div>
  );
};

const HomePage = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout><HeroSection /></Layout>} />
        <Route path="/quora" element={<Layout><Quora /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/about" element={<Layout><About /></Layout>} />
        <Route path="/create-story" element={<Layout><CreateStory /></Layout>} />
        <Route path="/case-stories" element={<Layout><SideBarPage /></Layout>} />
        <Route path="/stories/:storyId" element={<Layout><StoryView /></Layout>} />
      </Routes>
    </Router>
  );
};

export default HomePage;
