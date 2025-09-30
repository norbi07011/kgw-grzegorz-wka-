import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Page, CharityRecipient, StorageLocation, CharityEvent, DonationCategory } from '../types';
import DonationForm from '../components/DonationForm';
import StorageMap from '../components/StorageMap';
import NeedsManager from '../components/NeedsManager';

interface CharityPageProps {
  navigateTo: (page: Page) => void;
}

const CharityPage: React.FC<CharityPageProps> = ({ navigateTo }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'donate' | 'recipients' | 'locations' | 'events' | 'needs'>('overview');
  const [selectedCategory, setSelectedCategory] = useState<DonationCategory | 'all'>('all');

  const [selectedLocation, setSelectedLocation] = useState<string>('');

  // Przykładowe dane - w rzeczywistej aplikacji byłyby pobierane z API
  const charityRecipients: CharityRecipient[] = [
    {
      id: '1',
      name: 'Dom Dziecka "Słoneczko"',
      type: 'dom-dziecka',
      address: 'ul. Miłości 15, Grzegorzówka',
      contactPerson: 'Maria Kowalska',
      phone: '+48 123 456 789',
      email: 'kontakt@sloneczko.pl',
      description: 'Dom dziecka opiekujący się 45 dziećmi w wieku od 3 do 18 lat. Szczególnie potrzebujemy odzieży, zabawek edukacyjnych i artykułów szkolnych.',
      currentNeeds: ['Odzież zimowa dla dzieci 6-12 lat', 'Laptop do nauki zdalnej', 'Gry planszowe', 'Artykuły szkolne'],
      urgentNeeds: ['Buty zimowe rozmiary 28-35', 'Kurtki dla nastolatków'],
      acceptedCategories: ['odzież', 'zabawki', 'artykuły-szkolne', 'książki', 'elektronika'],
      isVerified: true,
      image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=300&fit=crop',
      website: 'https://sloneczko.pl'
    },
    {
      id: '2',
      name: 'Schronisko "Cztery Łapy"',
      type: 'schronisko-zwierząt',
      address: 'ul. Zwierzęca 8, Grzegorzówka',
      contactPerson: 'Jan Nowak',
      phone: '+48 987 654 321',
      email: 'schronisko@czterylaps.pl',
      description: 'Schronisko dla bezdomnych zwierząt, obecnie opiekujące się 120 psami i 80 kotami. Zawsze potrzebujemy karmy, koców i zabawek dla zwierząt.',
      currentNeeds: ['Karma sucha dla psów', 'Koce i ręczniki', 'Zabawki dla psów', 'Środki czystości'],
      urgentNeeds: ['Leki przeciwpasożytnicze', 'Karma dla szczeniąt'],
      acceptedCategories: ['artykuły-dla-zwierząt', 'spożywcze'],
      isVerified: true,
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop',
      website: 'https://czterylaps.pl'
    },
    {
      id: '3',
      name: 'Dom Seniora "Jesień Życia"',
      type: 'dom-seniora',
      address: 'ul. Spokojnej Starości 22, Grzegorzówka',
      contactPerson: 'Anna Wiśniewska',
      phone: '+48 555 444 333',
      email: 'kontakt@jesienzycia.pl',
      description: 'Dom opieki nad osobami starszymi. Mieszka tu 60 seniorów. Potrzebujemy artykułów higienicznych, książek i rzeczy które umilą czas.',
      currentNeeds: ['Artykuły higieniczne', 'Książki', 'Gry i puzzle', 'Rośliny doniczkowe'],
      urgentNeeds: ['Wózki inwalidzkie', 'Środki do pielęgnacji skóry'],
      acceptedCategories: ['higieniczne', 'książki', 'inne'],
      isVerified: true,
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop'
    }
  ];

  const storageLocations: StorageLocation[] = [
    {
      id: '1',
      name: 'Magazyn Główny KGW',
      address: 'ul. Centralna 5, Grzegorzówka',
      coordinates: { lat: 50.0647, lng: 19.9450 },
      contactPerson: 'Barbara Zielińska',
      phone: '+48 111 222 333',
      openingHours: 'Pon-Pt: 9:00-17:00, Sob: 9:00-13:00',
      capacity: 'Duży - do 500 przedmiotów',
      availableSpace: 75,
      acceptedCategories: ['odzież', 'zabawki', 'artykuły-szkolne', 'książki', 'elektronika'],
      isAccessible: true,
      hasColdStorage: false,
      instructions: 'Wejście od strony parkingu. Dzwonić przed przyjściem.'
    },
    {
      id: '2',
      name: 'Punkt Zbiorczy - Sklep Spożywczy',
      address: 'ul. Handlowa 12, Grzegorzówka',
      coordinates: { lat: 50.0612, lng: 19.9380 },
      contactPerson: 'Krystyna Mazur',
      phone: '+48 222 333 444',
      openingHours: 'Pon-Niedz: 7:00-20:00',
      capacity: 'Średni - do 200 przedmiotów',
      availableSpace: 60,
      acceptedCategories: ['spożywcze', 'higieniczne', 'artykuły-dla-zwierząt'],
      isAccessible: true,
      hasColdStorage: true,
      instructions: 'Produkty spożywcze oddawać bezpośrednio do ladzy chłodniczej.'
    },
    {
      id: '3',
      name: 'Centrum Społeczne',
      address: 'ul. Główna 1, Grzegorzówka',
      coordinates: { lat: 50.0590, lng: 19.9420 },
      contactPerson: 'Janina Kowalczyk',
      phone: '+48 333 444 555',
      openingHours: 'Wt, Czw: 10:00-16:00',
      capacity: 'Mały - do 100 przedmiotów',
      availableSpace: 85,
      acceptedCategories: ['odzież', 'meble', 'inne'],
      isAccessible: false,
      hasColdStorage: false,
      instructions: 'Wejście przez główne drzwi budynku. Większe przedmioty zgłaszać wcześniej telefonicznie.'
    }
  ];

  const charityEvents: CharityEvent[] = [
    {
      id: '1',
      title: 'Zbiórka na Święta 2026',
      description: 'Zbieramy prezenty dla dzieci z domów dziecka na nadchodzące święta. Cel: 200 prezentów.',
      startDate: '2026-01-15',
      endDate: '2026-02-28',
      targetCategories: ['zabawki', 'odzież', 'artykuły-szkolne'],
      targetRecipients: ['1'],
      goalDescription: '200 prezentów dla dzieci',
      currentProgress: 15,
      image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop',
      isActive: true
    },
    {
      id: '2',
      title: 'Zimowa Akcja Ciepło',
      description: 'Zbieramy ciepłe ubrania i koce dla osób potrzebujących. Szczególnie potrzebne są kurtki zimowe.',
      startDate: '2026-01-01',
      endDate: '2026-03-31',
      targetCategories: ['odzież'],
      targetRecipients: ['1', '3'],
      goalDescription: '500 sztuk ciepłej odzieży',
      currentProgress: 8,
      image: 'https://images.unsplash.com/photo-1544966503-7cc5ac882d5f?w=400&h=300&fit=crop',
      isActive: true
    }
  ];

  const categoryIcons: Record<DonationCategory, string> = {
    'odzież': '👕',
    'zabawki': '🧸',
    'artykuły-szkolne': '📚',
    'spożywcze': '🥫',
    'higieniczne': '🧴',
    'meble': '🛋️',
    'elektronika': '💻',
    'książki': '📖',
    'artykuły-dla-zwierząt': '🐕',
    'inne': '📦'
  };

  const renderOverview = () => (
    <div className="space-y-16">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto">
        <div className="relative">
          <div className="absolute -inset-8 bg-gradient-to-r from-red-100 to-pink-100 rounded-3xl transform rotate-1 opacity-50"></div>
          <div className="absolute -inset-8 bg-gradient-to-r from-blue-100 to-purple-100 rounded-3xl transform -rotate-1 opacity-50"></div>
          <div className="relative bg-white rounded-3xl p-12 shadow-2xl border-4 border-gradient-to-r from-red-200 to-pink-200">
            <div className="text-6xl mb-6">❤️</div>
            <h1 className="text-5xl font-bold gradient-text mb-6">Zbiórki Charytatywne</h1>
            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Od stycznia 2026 roku organizujemy regularne zbiórki charytatywne dla domów dziecka, 
              schronisk zwierząt i innych potrzebujących. Dołącz do nas i pomóż budować lepszą społeczność!
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setActiveTab('donate')}
                className="btn btn-primary"
              >
                <span className="flex items-center">
                  💝 Przekaż Dary
                </span>
              </button>
              <button
                onClick={() => setActiveTab('recipients')}
                className="btn btn-secondary"
              >
                <span className="flex items-center">
                  🏠 Zobacz Odbiorców
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Active Events */}
      <div>
        <h2 className="text-4xl font-bold gradient-text text-center mb-12">Aktualne Zbiórki</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {charityEvents.filter(event => event.isActive).map(event => (
            <div key={event.id} className="card-interactive bg-white rounded-2xl shadow-xl p-8 border-4 border-blue-100">
              <img 
                src={event.image} 
                alt={event.title}
                className="w-full h-48 object-cover rounded-xl mb-6"
              />
              <h3 className="text-2xl font-bold text-slate-800 mb-4">{event.title}</h3>
              <p className="text-slate-600 mb-6">{event.description}</p>
              
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-slate-600">Postęp</span>
                  <span className="text-sm font-bold text-blue-600">{event.currentProgress}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${event.currentProgress}%` }}
                  ></div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {event.targetCategories.map(category => (
                  <span 
                    key={category}
                    className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {categoryIcons[category]} {category}
                  </span>
                ))}
              </div>

              <div className="text-center">
                <button
                  onClick={() => setActiveTab('donate')}
                  className="btn btn-info w-full"
                >
                  Wesprzyj Zbiórkę
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <div>
        <h2 className="text-4xl font-bold gradient-text text-center mb-12">Nasze Działania w Liczbach</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-green-300 to-emerald-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-green-100">
                <div className="text-4xl mb-2">🎯</div>
                <div className="text-3xl font-bold gradient-text mb-2">3</div>
                <div className="text-slate-600 font-medium">Odbiorców</div>
              </div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-300 to-purple-300 rounded-2xl opacity-20 transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-blue-100">
                <div className="text-4xl mb-2">📍</div>
                <div className="text-3xl font-bold gradient-text mb-2">3</div>
                <div className="text-slate-600 font-medium">Magazynów</div>
              </div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-red-300 to-pink-300 rounded-2xl opacity-20 transform rotate-3 group-hover:rotate-6 transition-transform duration-500"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-red-100">
                <div className="text-4xl mb-2">📦</div>
                <div className="text-3xl font-bold gradient-text mb-2">10</div>
                <div className="text-slate-600 font-medium">Kategorii</div>
              </div>
            </div>
          </div>
          
          <div className="text-center group">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-yellow-300 to-orange-300 rounded-2xl opacity-20 transform -rotate-3 group-hover:-rotate-6 transition-transform duration-500"></div>
              <div className="relative bg-white p-8 rounded-2xl shadow-xl border-4 border-yellow-100">
                <div className="text-4xl mb-2">⏰</div>
                <div className="text-3xl font-bold gradient-text mb-2">24/7</div>
                <div className="text-slate-600 font-medium">Dostępność</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderRecipients = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Odbiorcy Darów</h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          Sprawdź, komu pomagamy i jakie są ich aktualne potrzeby
        </p>
      </div>

      <div className="grid gap-8">
        {charityRecipients.map(recipient => (
          <div key={recipient.id} className="card-interactive bg-white rounded-2xl shadow-xl border-4 border-blue-100 overflow-hidden">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="relative">
                <img 
                  src={recipient.image} 
                  alt={recipient.name}
                  className="w-full h-64 md:h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    ✓ Zweryfikowany
                  </span>
                </div>
              </div>
              
              <div className="md:col-span-2 p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 mb-2">{recipient.name}</h3>
                    <div className="flex items-center text-slate-600 mb-2">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      </svg>
                      {recipient.address}
                    </div>
                    <div className="flex items-center text-slate-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                      </svg>
                      {recipient.phone}
                    </div>
                  </div>
                  {recipient.website && (
                    <a 
                      href={recipient.website} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="btn btn-info text-sm"
                    >
                      🌐 Strona WWW
                    </a>
                  )}
                </div>

                <p className="text-slate-600 mb-6">{recipient.description}</p>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                      <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                      Aktualne Potrzeby
                    </h4>
                    <ul className="space-y-2">
                      {recipient.currentNeeds.map((need, index) => (
                        <li key={index} className="text-sm text-slate-600 flex items-start">
                          <span className="w-2 h-2 bg-blue-300 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          {need}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-800 mb-3 flex items-center">
                      <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                      Pilnie Potrzebne
                    </h4>
                    <ul className="space-y-2">
                      {recipient.urgentNeeds.map((need, index) => (
                        <li key={index} className="text-sm text-red-600 flex items-start font-medium">
                          <span className="w-2 h-2 bg-red-400 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                          {need}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6">
                  <h4 className="font-bold text-slate-800 mb-3">Przyjmowane Kategorie</h4>
                  <div className="flex flex-wrap gap-2">
                    {recipient.acceptedCategories.map(category => (
                      <span 
                        key={category}
                        className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {categoryIcons[category]} {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderLocations = () => (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-4">Punkty Zbiórek</h2>
        <p className="text-xl text-slate-600 max-w-3xl mx-auto">
          Znajdź najbliższy punkt, gdzie możesz przekazać dary
        </p>
      </div>

      {/* Mapa i lista */}
      <StorageMap 
        locations={storageLocations}
        selectedLocation={selectedLocation}
        onLocationSelect={setSelectedLocation}
      />

      {/* Szczegóły wybranej lokalizacji */}
      {selectedLocation && (
        <div className="max-w-4xl mx-auto">
          {(() => {
            const location = storageLocations.find(loc => loc.id === selectedLocation);
            if (!location) return null;
            
            return (
              <div className="bg-white rounded-2xl shadow-xl border-4 border-green-100 p-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-800 mb-2">{location.name}</h3>
                  <p className="text-slate-600">{location.address}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4">📞 Kontakt</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <span className="w-4 h-4 mr-2">👤</span>
                        <span>{location.contactPerson}</span>
                      </div>
                      <div className="flex items-center">
                        <span className="w-4 h-4 mr-2">📞</span>
                        <a href={`tel:${location.phone}`} className="text-blue-600 hover:underline">{location.phone}</a>
                      </div>
                      <div className="flex items-center">
                        <span className="w-4 h-4 mr-2">🕒</span>
                        <span>{location.openingHours}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-slate-800 mb-4">ℹ️ Informacje</h4>
                    <div className="space-y-2 text-sm">
                      <div><strong>Pojemność:</strong> {location.capacity}</div>
                      <div><strong>Dostępne miejsce:</strong> 
                        <span className={`ml-1 font-bold ${
                          location.availableSpace > 70 ? 'text-green-600' :
                          location.availableSpace > 40 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {location.availableSpace}%
                        </span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg mt-4">
                        <strong>Instrukcje:</strong>
                        <p className="text-slate-600 mt-1">{location.instructions}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <h4 className="font-bold text-slate-800 mb-3">📦 Przyjmowane kategorie</h4>
                  <div className="flex flex-wrap gap-2">
                    {location.acceptedCategories.map(category => (
                      <span 
                        key={category}
                        className="bg-green-50 text-green-700 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {categoryIcons[category]} {category}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {[
            { id: 'overview', label: '🏠 Przegląd', icon: '🏠' },
            { id: 'donate', label: '💝 Przekaż Dary', icon: '💝' },
            { id: 'needs', label: '📝 Potrzeby', icon: '📝' },
            { id: 'recipients', label: '🎯 Odbiorcy', icon: '🎯' },
            { id: 'locations', label: '📍 Magazyny', icon: '📍' },
            { id: 'events', label: '📅 Zbiórki', icon: '📅' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-red-300 hover:text-red-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="max-w-7xl mx-auto">
          {activeTab === 'overview' && renderOverview()}
          {activeTab === 'donate' && <DonationForm />}
          {activeTab === 'needs' && (
            <NeedsManager 
              recipients={charityRecipients} 
              categoryIcons={categoryIcons}
            />
          )}
          {activeTab === 'recipients' && renderRecipients()}
          {activeTab === 'locations' && renderLocations()}
          {activeTab === 'events' && renderOverview()} {/* Events are shown in overview for now */}
        </div>
      </div>
    </div>
  );
};

export default CharityPage;