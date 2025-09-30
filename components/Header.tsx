

import React, { useState } from 'react';
import { Page } from '../types';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
  currentPage: Page;
  navigateTo: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, navigateTo }) => {
  const { t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems: { page: Page; label: string }[] = [
    { page: 'about', label: t.nav.about },
    { page: 'offer', label: t.nav.offer },
    { page: 'catering', label: '🍽️ Catering' },
    { page: 'charity', label: '❤️ Charytatywne' },
    { page: 'gallery', label: t.nav.gallery },
    { page: 'join', label: t.nav.join },
    { page: 'contact', label: t.nav.contact },
  ];

  const NavLink: React.FC<{ page: Page; label: string }> = ({ page, label }) => (
    <button
      onClick={() => {
          navigateTo(page);
          setIsMenuOpen(false);
      }}
      className={`relative px-6 py-3 text-sm font-semibold transition-all duration-300 group rounded-lg ${
        currentPage === page
          ? 'text-white bg-gradient-to-r from-red-500 to-red-600 shadow-lg'
          : 'text-slate-700 hover:text-red-600 hover:bg-red-50'
      }`}
    >
      {label}
      <span className={`absolute bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-red-500 transition-all duration-300 group-hover:w-4/5 ${currentPage === page ? 'w-4/5' : ''}`}></span>
    </button>
  );

  return (
    <header className="bg-white/95 backdrop-blur-md shadow-xl sticky top-0 z-50 border-b border-red-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 cursor-pointer group" onClick={() => navigateTo('home')}>
            <h1 className="text-3xl font-bold font-serif bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent group-hover:from-red-500 group-hover:to-red-700 transition-all duration-300">
              KGW Grzegorzówka
            </h1>
          </div>
          <div className="hidden md:flex items-center">
            <nav className="flex items-center space-x-2">
              {navItems.map((link) => (
                <NavLink key={link.page} {...link} />
              ))}
            </nav>
            <div className="ml-6">
                <LanguageSwitcher />
            </div>
          </div>
          <div className="md:hidden flex items-center">
            <LanguageSwitcher />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="ml-3 p-3 rounded-xl text-slate-700 hover:text-red-600 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all duration-300"
              aria-label="Toggle menu"
            >
              <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md shadow-xl border-t border-red-100">
          <div className="px-4 pt-4 pb-6 space-y-2 flex flex-col items-center">
            {navItems.map((link) => (
              <NavLink key={link.page} {...link} />
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;