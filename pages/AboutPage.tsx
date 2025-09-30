

import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Page } from '../types';

interface AboutPageProps {
  navigateTo: (page: Page) => void;
}

interface TeamMember {
  id: number;
  name: string;
  role: string;
  description: string;
  image: string;
  achievements: string[];
}

const AboutPage: React.FC<AboutPageProps> = ({ navigateTo }) => {
  const { t } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Przykładowe dane zespołu - można zastąpić prawdziwymi zdjęciami
  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Anna Kowalska",
      role: "Prezeska KGW",
      description: "Doświadczona organizatorka z 15-letnim stażem w prowadzeniu zespołów kobiecych. Specjalizuje się w tradycyjnych przepisach i organizacji wydarzeń kulturalnych.",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face",
      achievements: ["Organizatorka 20+ wydarzeń", "Autorka książki kucharskiej", "Mentor młodych kobiet"]
    },
    {
      id: 2,
      name: "Maria Nowak",
      role: "Wiceprezeska",
      description: "Ekspertka w dziedzinie tradycyjnych rzemiosł i rękodzieła. Prowadzi warsztaty tkactwa i ceramiki, przekazując wiedzę kolejnym pokoleniom.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
      achievements: ["Mistrzyni tkactwa", "15 lat doświadczenia", "Instruktor rękodzieła"]
    },
    {
      id: 3,
      name: "Katarzyna Wiśniewska",
      role: "Skarbniczka",
      description: "Odpowiedzialna za finanse stowarzyszenia i koordinację projektów. Z wykształcenia ekonomistka, pasjonatka zrównoważonego rozwoju wsi.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
      achievements: ["Certyfikowany księgowy", "Specjalista grantów", "Doradca finansowy"]
    },
    {
      id: 4,
      name: "Barbara Zielińska",
      role: "Sekretarka",
      description: "Koordynatorka komunikacji i działań społecznych. Organizuje spotkania, prowadzi dokumentację i dba o kontakt z mediami oraz innymi organizacjami.",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
      achievements: ["Ekspert PR", "Organizator wydarzeń", "Koordynator wolontariatu"]
    },
    {
      id: 5,
      name: "Janina Mazur",
      role: "Członkini Zarządu",
      description: "Specjalistka od tradycyjnej kuchni regionalnej i konserwacji żywności. Prowadzi warsztaty kulinarne i popularyzuje zdrowe odżywianie.",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face",
      achievements: ["Kucharz regionalny", "Autor przepisów", "Instruktor kulinarny"]
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % teamMembers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [teamMembers.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % teamMembers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + teamMembers.length) % teamMembers.length);
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-8">{t.about.title}</h1>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-100 to-pink-100 rounded-3xl transform rotate-1"></div>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl transform -rotate-1"></div>
              <blockquote className="relative text-xl text-center text-slate-700 bg-white border border-slate-200 rounded-3xl p-12 shadow-2xl floating-quote">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 text-white p-3 rounded-full shadow-lg">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                    </svg>
                  </div>
                </div>
                <p className="italic font-medium leading-relaxed">{t.about.manifesto}</p>
              </blockquote>
            </div>
          </div>

          {/* About Section with Decorative Frames */}
          <div className="grid lg:grid-cols-2 gap-16 mb-24">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-300 to-pink-300 rounded-2xl opacity-20 transform rotate-3"></div>
              <div className="relative bg-white p-10 rounded-2xl shadow-xl border-4 border-red-100">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-red-500 to-pink-500 p-3 rounded-full mr-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">{t.about.goalsTitle}</h2>
                </div>
                <ul className="space-y-5">
                  {t.about.goals.map((goal, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="bg-gradient-to-r from-green-400 to-emerald-500 p-1 rounded-full mr-4 mt-1 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <span className="text-slate-700 leading-relaxed">{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-300 to-purple-300 rounded-2xl opacity-20 transform -rotate-3"></div>
              <div className="relative bg-white p-10 rounded-2xl shadow-xl border-4 border-blue-100">
                <div className="flex items-center mb-6">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-full mr-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
                    </svg>
                  </div>
                  <h2 className="text-3xl font-bold text-slate-800">{t.about.structureTitle}</h2>
                </div>
                <ul className="space-y-5">
                  {t.about.structure.map((item, index) => (
                    <li key={index} className="flex items-start group">
                      <div className="bg-gradient-to-r from-orange-400 to-red-500 p-1 rounded-full mr-4 mt-1 group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </div>
                      <span className="text-slate-700 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Statistics Section */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-text mb-4">Nasze Osiągnięcia</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Liczby mówią same za siebie - poznaj nasze sukcesy i wpływ na lokalną społeczność
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-300 to-purple-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-blue-100">
                    <div className="text-4xl font-bold gradient-text mb-2">25+</div>
                    <div className="text-slate-600 font-medium">Lat działalności</div>
                  </div>
                </div>
              </div>
              
              <div className="text-center group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-red-300 to-pink-300 rounded-2xl opacity-20 transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-red-100">
                    <div className="text-4xl font-bold gradient-text mb-2">150+</div>
                    <div className="text-slate-600 font-medium">Członkiń</div>
                  </div>
                </div>
              </div>
              
              <div className="text-center group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-300 to-emerald-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-green-100">
                    <div className="text-4xl font-bold gradient-text mb-2">500+</div>
                    <div className="text-slate-600 font-medium">Wydarzeń</div>
                  </div>
                </div>
              </div>
              
              <div className="text-center group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl opacity-20 transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-yellow-100">
                    <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                    <div className="text-slate-600 font-medium">Nagród</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Team Carousel Section */}
          <div className="mb-20">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-4">Nasz Zespół</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Poznaj kobiety, które tworzą serce naszego stowarzyszenia i codziennie pracują na rzecz lokalnej społeczności
              </p>
            </div>

            <div className="relative max-w-4xl mx-auto">
              {/* Carousel Container */}
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-8 border-gradient-to-r from-pink-200 to-purple-200">
                <div className="relative h-96 md:h-80">
                  {teamMembers.map((member, index) => (
                    <div
                      key={member.id}
                      className={`absolute inset-0 transition-all duration-1000 transform ${
                        index === currentSlide 
                          ? 'opacity-100 translate-x-0' 
                          : index < currentSlide 
                            ? 'opacity-0 -translate-x-full' 
                            : 'opacity-0 translate-x-full'
                      }`}
                    >
                      <div className="grid md:grid-cols-2 h-full">
                        {/* Image Section */}
                        <div className="relative overflow-hidden bg-gradient-to-br from-pink-100 to-purple-100">
                          <img 
                            src={member.image} 
                            alt={member.name}
                            className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                          <div className="absolute bottom-4 left-4 text-white">
                            <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3">
                              <h3 className="text-2xl font-bold">{member.name}</h3>
                              <p className="text-lg opacity-90">{member.role}</p>
                            </div>
                          </div>
                        </div>

                        {/* Content Section */}
                        <div className="p-8 flex flex-col justify-center bg-gradient-to-br from-white to-slate-50">
                          <div className="mb-6">
                            <h3 className="text-2xl font-bold text-slate-800 mb-2">{member.name}</h3>
                            <p className="text-lg font-semibold text-red-600 mb-4">{member.role}</p>
                            <p className="text-slate-600 leading-relaxed mb-6">{member.description}</p>
                          </div>
                          
                          <div>
                            <h4 className="text-lg font-semibold text-slate-800 mb-3 flex items-center">
                              <svg className="w-5 h-5 text-yellow-500 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                              </svg>
                              Osiągnięcia
                            </h4>
                            <ul className="space-y-2">
                              {member.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-center text-sm text-slate-600">
                                  <div className="w-2 h-2 bg-gradient-to-r from-red-400 to-pink-400 rounded-full mr-3"></div>
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Navigation Buttons */}
                <button
                  onClick={prevSlide}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-slate-700 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-slate-700 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {teamMembers.map((_, index) => (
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
              </div>
            </div>
          </div>

          {/* Awards and Certificates Section */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-text mb-4">Nagrody i Wyróżnienia</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Doceniane za naszą działalność przez władze lokalne i organizacje społeczne
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-yellow-100 text-center">
                    <div className="text-6xl mb-4">🏆</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Nagroda Wojewódzka</h3>
                    <p className="text-slate-600 mb-4">Za wybitne osiągnięcia w kultywowaniu tradycji regionalnych</p>
                    <span className="text-sm font-semibold text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">2019</span>
                  </div>
                </div>
              </div>
              
              <div className="group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-300 to-purple-300 rounded-2xl opacity-20 transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-blue-100 text-center">
                    <div className="text-6xl mb-4">🎖️</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Medal za Zasługi</h3>
                    <p className="text-slate-600 mb-4">Przyznany przez Urząd Gminy za działalność społeczną</p>
                    <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">2021</span>
                  </div>
                </div>
              </div>
              
              <div className="group">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-300 to-emerald-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
                  <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-green-100 text-center">
                    <div className="text-6xl mb-4">🌟</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">Certyfikat Jakości</h3>
                    <p className="text-slate-600 mb-4">Za wysoką jakość produktów tradycyjnych i ekologicznych</p>
                    <span className="text-sm font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">2022</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline Section */}
          <div className="mb-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold gradient-text mb-4">Historia Naszej Działalności</h2>
              <p className="text-xl text-slate-600 max-w-3xl mx-auto">
                Przejrzyj najważniejsze momenty w historii KGW Grzegorzówka
              </p>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
              {/* Vertical Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-red-400 to-pink-400 rounded-full"></div>
              
              <div className="space-y-16">
                {/* Timeline Item 1 */}
                <div className="relative flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-l-4 border-red-400">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">1998</h3>
                      <h4 className="text-lg font-semibold text-red-600 mb-2">Założenie Stowarzyszenia</h4>
                      <p className="text-slate-600">Grupa entuzjastycznych kobiet założyła KGW Grzegorzówka z misją kultywowania tradycji wiejskich.</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-red-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1 pl-8"></div>
                </div>
                
                {/* Timeline Item 2 */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1 text-left pl-8">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-r-4 border-blue-400">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">2005</h3>
                      <h4 className="text-lg font-semibold text-blue-600 mb-2">Pierwsze Duże Sukcesy</h4>
                      <p className="text-slate-600">Zdobycie nagrody wojewódzkiej za promocję tradycji kulinarnych i rękodzielniczych.</p>
                    </div>
                  </div>
                </div>
                
                {/* Timeline Item 3 */}
                <div className="relative flex items-center">
                  <div className="flex-1 text-right pr-8">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-l-4 border-green-400">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">2015</h3>
                      <h4 className="text-lg font-semibold text-green-600 mb-2">Rozszerzenie Działalności</h4>
                      <p className="text-slate-600">Uruchomienie pierwszych warsztatów online i współpracy z innymi KGW w regionie.</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-green-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1 pl-8"></div>
                </div>
                
                {/* Timeline Item 4 */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-purple-500 rounded-full border-4 border-white shadow-lg"></div>
                  <div className="flex-1 text-left pl-8">
                    <div className="bg-white p-6 rounded-2xl shadow-xl border-r-4 border-purple-400">
                      <h3 className="text-xl font-bold text-slate-800 mb-2">2023</h3>
                      <h4 className="text-lg font-semibold text-purple-600 mb-2">Era Cyfrowa</h4>
                      <p className="text-slate-600">Uruchomienie nowoczesnej strony internetowej i rozszerzenie oferty o zamówienia online.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center">
            <div className="relative inline-block">
              <div className="absolute -inset-2 bg-gradient-to-r from-red-300 to-pink-300 rounded-2xl opacity-30 transform rotate-2"></div>
              <button
                onClick={() => navigateTo('statute')}
                className="relative bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-bold py-4 px-8 rounded-2xl transform transition-all duration-300 hover:scale-105 hover:-rotate-1 shadow-xl"
              >
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                  </svg>
                  {t.about.statuteButton}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;