

import React, { useState, useCallback } from 'react';
import { Page } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import OfferPage from './pages/OfferPage';
import GalleryPage from './pages/GalleryPage';
import JoinPage from './pages/JoinPage';
import ContactPage from './pages/ContactPage';
import PrivacyPage from './pages/PrivacyPage';
import StatutePage from './pages/StatutePage';
import CharityPage from './pages/CharityPage';
import CateringPage from './pages/CateringPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [contactSubject, setContactSubject] = useState<string>('');

  const navigateTo = useCallback((page: Page, subject?: string) => {
    setCurrentPage(page);
    if (subject) {
      setContactSubject(subject);
    } else {
      setContactSubject('');
    }
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'about':
        return <AboutPage navigateTo={navigateTo} />;
      case 'offer':
        return <OfferPage navigateTo={navigateTo} />;
      case 'catering':
        return <CateringPage />;
      case 'charity':
        return <CharityPage navigateTo={navigateTo} />;
      case 'gallery':
        return <GalleryPage />;
      case 'join':
        return <JoinPage />;
      case 'contact':
        return <ContactPage defaultSubject={contactSubject} />;
      case 'privacy':
          return <PrivacyPage />;
      case 'statute':
          return <StatutePage />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen flex flex-col antialiased text-slate-800">
      <Header currentPage={currentPage} navigateTo={navigateTo} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer navigateTo={navigateTo} />
    </div>
  );
};

export default App;