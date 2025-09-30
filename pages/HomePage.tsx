

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Page } from '../types';

interface HomePageProps {
  navigateTo: (page: Page) => void;
}

const ActivityIcon: React.FC<{ type: 'culture' | 'community' | 'development' }> = ({ type }) => {
  const icons = {
    culture: (
      <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform transition-transform duration-300 hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-12v4m-2-2h4m5 4v4m-2-2h4M17 3h4M19 5v-4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zM12 14v7l9-5v-7l-9 5zM12 21v-7l-9-5v7l9 5z" />
        </svg>
      </div>
    ),
    community: (
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform transition-transform duration-300 hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
    ),
    development: (
      <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg transform transition-transform duration-300 hover:scale-110">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      </div>
    ),
  };
  return icons[type];
};

const HomePage: React.FC<HomePageProps> = ({ navigateTo }) => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Obrazy dla efektu paralaksy - lokalne zdjęcia z Grzegorzówki
  const parallaxImages = [
    {
      id: 1,
      url: '/images/Zdj%C4%99cie%20WhatsApp%202025-09-29%20o%2020.54.47_376f032e.jpg',
      title: 'Nasza Piękna Grzegorzówka',
      subtitle: 'Widoki z naszej wsi - prawdziwe mazowieckie krajobrazy'
    },
    {
      id: 2,
      url: '/images/Zdj%C4%99cie%20WhatsApp%202025-09-29%20o%2020.54.47_f6704c4c.jpg',
      title: 'Życie w Grzegorzówce',
      subtitle: 'Codzienność naszej społeczności pełna tradycji'
    },
    {
      id: 3,
      url: '/images/Zdj%C4%99cie%20WhatsApp%202025-09-29%20o%2021.11.19_8b16d3c9.jpg',
      title: 'Serce Naszej Wsi',
      subtitle: 'Miejsca, które tworzą naszą wspólnotę'
    }
  ];

  // Automatyczne przełączanie slajdów
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % parallaxImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [parallaxImages.length]);

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Parallax Hero Section z Carousel */}
      <section className="relative h-screen overflow-hidden">
        {/* Carousel Container */}
        <div className="absolute inset-0">
          {parallaxImages.map((image, index) => (
            <div
              key={image.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide 
                  ? 'opacity-100 scale-100' 
                  : index === (currentSlide - 1 + parallaxImages.length) % parallaxImages.length
                  ? 'opacity-0 scale-110'
                  : 'opacity-0 scale-95'
              }`}
              style={{
                backgroundImage: `url(${image.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
              }}
            >
              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/30 to-transparent"></div>
            </div>
          ))}
        </div>

        {/* Floating Images - Thumbnail Preview */}
        <div className="absolute top-4 right-4 z-20 flex flex-col space-y-2">
          {parallaxImages.slice(0, 3).map((image, index) => (
            <div 
              key={`thumb-${image.id}`}
              className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 backdrop-blur-sm shadow-lg cursor-pointer transform transition-all duration-300 hover:scale-110 ${
                index === currentSlide ? 'border-white/80 scale-110' : 'border-white/30 hover:border-white/60'
              }`}
              onClick={() => setCurrentSlide(index)}
              style={{
                backgroundImage: `url(${image.url})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center'
              }}
            >
              <div className="absolute inset-0 bg-black/20"></div>
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="relative h-full flex items-center justify-center text-white z-10">
          <div className="container mx-auto px-4 text-center">
            <div className="animate-fadeInUp">
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 drop-shadow-2xl">
                {t.hero.title}
              </h1>
              <p className="text-xl md:text-2xl max-w-4xl mx-auto font-light leading-relaxed drop-shadow-lg mb-4">
                {t.hero.subtitle}
              </p>
              <p className="text-lg opacity-90 italic mb-12 animate-pulse">
                {parallaxImages[currentSlide].subtitle}
              </p>
              <div className="flex justify-center gap-6 flex-wrap">
                <button
                  onClick={() => navigateTo('offer')}
                  className="btn-primary transform hover:scale-105 transition-all duration-300"
                >
                  {t.hero.button1}
                </button>
                <button
                  onClick={() => navigateTo('join')}
                  className="btn-secondary transform hover:scale-105 transition-all duration-300"
                >
                  {t.hero.button2}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
          {parallaxImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide 
                  ? 'bg-white scale-125' 
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={() => setCurrentSlide((prev) => (prev - 1 + parallaxImages.length) % parallaxImages.length)}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={() => setCurrentSlide((prev) => (prev + 1) % parallaxImages.length)}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-all duration-300"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* CSS Styles for animations */}
        <style jsx>{`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-fadeInUp {
            animation: fadeInUp 1s ease-out;
          }
        `}</style>
      </section>

      {/* Key Activities Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50/50 to-blue-50/50"></div>
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div className="card-interactive p-10 group">
            <ActivityIcon type="culture" />
            <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-red-600 transition-colors duration-300">{t.activities.culture.title}</h3>
            <p className="text-slate-600 leading-relaxed">{t.activities.culture.desc}</p>
          </div>
          <div className="card-interactive p-10 group">
            <ActivityIcon type="community" />
            <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-blue-600 transition-colors duration-300">{t.activities.community.title}</h3>
            <p className="text-slate-600 leading-relaxed">{t.activities.community.desc}</p>
          </div>
          <div className="card-interactive p-10 group">
            <ActivityIcon type="development" />
            <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-green-600 transition-colors duration-300">{t.activities.development.title}</h3>
            <p className="text-slate-600 leading-relaxed">{t.activities.development.desc}</p>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="py-24 bg-gradient-to-br from-slate-100 to-blue-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-slate-800">{t.news.title}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[1, 2, 3].map((item) => (
              <div key={item} className="card-interactive group overflow-hidden">
                <div className="relative overflow-hidden">
                  <img loading="lazy" src={`https://picsum.photos/400/250?image=10${item}`} alt={t.news.sampleTitle} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3 text-slate-800 group-hover:text-red-600 transition-colors duration-300">{t.news.sampleTitle} {item}</h3>
                  <p className="text-slate-600 mb-6 text-sm leading-relaxed">{t.news.sampleDesc}</p>
                  <a href="#" className="inline-flex items-center font-semibold text-red-600 hover:text-red-700 transition-all duration-300 group-hover:translate-x-2">
                    {t.news.readMore} 
                    <svg className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity Section - NEW */}
      <section className="py-24 bg-gradient-to-br from-red-50 via-pink-50 to-purple-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-red-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-pink-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-pulse delay-500"></div>
        
        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block">
              <div className="text-6xl mb-4 animate-bounce">🍽️</div>
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
                Nowe Usługi Cateringowe
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-6 rounded-full"></div>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                Rozpoczynamy działalność cateringową! Nasze doświadczone panie przygotują 
                tradycyjne potrawy na Państwa wydarzenia - od intymnych rodzinnych spotkań po wielkie uroczystości.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Card 1 */}
            <div className="card-interactive bg-white p-8 text-center group border-4 border-emerald-100">
              <div className="relative">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">👩‍�</div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">4</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Doświadczone Kucharki</h3>
              <p className="text-slate-600 text-sm">
                Nasze panie z wieloletnim doświadczeniem przygotują tradycyjne polskie smaki
              </p>
            </div>

            {/* Card 2 */}
            <div className="card-interactive bg-white p-8 text-center group border-4 border-teal-100">
              <div className="relative">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🎉</div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">∞</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Każda Okazja</h3>
              <p className="text-slate-600 text-sm">
                Wesela, chrzciny, urodziny, spotkania firmowe - zorganizujemy każde wydarzenie
              </p>
            </div>

            {/* Card 3 */}
            <div className="card-interactive bg-white p-8 text-center group border-4 border-cyan-100">
              <div className="relative">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">🏠</div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">📍</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">U Państwa lub U Nas</h3>
              <p className="text-slate-600 text-sm">
                Gotowanie na miejscu w Państwa kuchni lub dostawa gotowych posiłków
              </p>
            </div>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <div className="relative inline-block mb-8">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-300 to-teal-300 rounded-2xl opacity-30 transform rotate-2 animate-pulse"></div>
              <div className="relative bg-white border-4 border-emerald-100 rounded-2xl p-8 shadow-xl">
                <h3 className="text-2xl font-bold text-slate-800 mb-4">
                  🍽️ Nowa Oferta Cateringowa
                </h3>
                <p className="text-slate-600 mb-6">
                  Skontaktuj się z nami już dziś! Nasze panie chętnie przygotują wyjątkowe menu na Państwa wydarzenie.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button
                    onClick={() => navigateTo('catering')}
                    className="btn btn-primary"
                  >
                    <span className="flex items-center">
                      🍽️ Zobacz Usługi
                    </span>
                  </button>
                  <button
                    onClick={() => navigateTo('catering')}
                    className="btn btn-info"
                  >
                    <span className="flex items-center">
                      � Skontaktuj się
                    </span>
                  </button>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto text-center">
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                <div className="text-2xl font-bold gradient-text">6</div>
                <div className="text-xs text-slate-600">Usług</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                <div className="text-2xl font-bold gradient-text">4</div>
                <div className="text-xs text-slate-600">Kucharek</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                <div className="text-2xl font-bold gradient-text">25+</div>
                <div className="text-xs text-slate-600">Lat doświadczenia</div>
              </div>
              <div className="bg-white/70 backdrop-blur-sm rounded-xl p-4 border border-emerald-100">
                <div className="text-2xl font-bold gradient-text">150</div>
                <div className="text-xs text-slate-600">Max. gości</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stone-100">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold">{t.cta.title}</h2>
          <button
            onClick={() => navigateTo('join')}
            className="mt-8 btn-primary"
          >
            {t.cta.button}
          </button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;