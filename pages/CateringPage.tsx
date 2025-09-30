import React, { useState, useEffect } from 'react';
import { CateringService, BookingRequest, ChefProfile, EventPackage, MenuCategory, AvailabilitySlot, CateringServiceType, EventType, CuisineType, ServiceStatus } from '../types';

const CateringPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('usługi');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [bookingData, setBookingData] = useState<Partial<BookingRequest>>({});
  const [availableChefs, setAvailableChefs] = useState<ChefProfile[]>([]);
  const [showBookingForm, setShowBookingForm] = useState(false);

  // Przykładowe dane kucharek z Koła Gospodyń
  const chefs: ChefProfile[] = [
    {
      id: '1',
      name: 'Stanisława Kowalska',
      role: 'Mistrzyni tradycyjnej kuchni polskiej',
      specialties: ['tradycyjna-polska', 'regionalna'],
      experience: 25,
      description: 'Ekspertka w przygotowywaniu tradycyjnych polskich potraw. Specjalizuje się w pierogach, kotletach schabowych i domowych deserach.',
      avatar: '👩‍🍳',
      skills: ['Pierogi', 'Rosół', 'Kotlety', 'Ciasta', 'Kompoty'],
      certifications: ['Certyfikat HACCP', 'Kurs żywienia zbiorowego'],
      availableDays: ['poniedziałek', 'środa', 'piątek', 'sobota'],
      hourlyRate: 45,
      isAvailable: true,
      portfolio: [
        { dishName: 'Pierogi z kapustą i grzybami', image: '🥟', description: 'Tradycyjne pierogi według babcinego przepisu' },
        { dishName: 'Kotlet schabowy z ziemniakami', image: '🍖', description: 'Klasyczny kotlet z paniertką własnej roboty' },
        { dishName: 'Sernik krakowski', image: '🍰', description: 'Delikatny sernik na kruchym spodzie' }
      ]
    },
    {
      id: '2',
      name: 'Maria Nowak',
      role: 'Specjalistka od wypieków i deserów',
      specialties: ['tradycyjna-polska', 'dla-dzieci'],
      experience: 18,
      description: 'Mistrzyni w przygotowywaniu ciast, tortów i słodkości. Szczególnie polecana na urodziny dziecięce i rodzinne święta.',
      avatar: '👵',
      skills: ['Torty', 'Ciasta', 'Ciasteczka', 'Mazurki', 'Babki'],
      certifications: ['Kurs cukiernictwa artystycznego'],
      availableDays: ['wtorek', 'czwartek', 'sobota', 'niedziela'],
      hourlyRate: 40,
      isAvailable: true,
      portfolio: [
        { dishName: 'Tort urodzinowy z kremem', image: '🎂', description: 'Wielowarstwowy tort z kremem własnej roboty' },
        { dishName: 'Mazurek wielkanocny', image: '🍯', description: 'Tradycyjny mazurek z bakaliami' },
        { dishName: 'Piernik świąteczny', image: '🍞', description: 'Aromatyczny piernik z przyprawami' }
      ]
    },
    {
      id: '3',
      name: 'Janina Wiśniewska',
      role: 'Organizatorka wydarzeń i obsługa',
      specialties: ['międzynarodowa', 'wegetariańska'],
      experience: 12,
      description: 'Specjalizuje się w organizacji całych wydarzeń - od menu po dekoracje. Ekspertka od przyjęć rodzinnych i firmowych.',
      avatar: '🎭',
      skills: ['Organizacja imprez', 'Dekoracje', 'Obsługa gości', 'Menu wegetariańskie'],
      certifications: ['Kurs event managementu', 'Kurs florystyki'],
      availableDays: ['piątek', 'sobota', 'niedziela'],
      hourlyRate: 55,
      isAvailable: true,
      portfolio: [
        { dishName: 'Bufet wegetariański', image: '🥗', description: 'Różnorodne potrawy wegetariańskie' },
        { dishName: 'Bankiet ślubny', image: '💒', description: 'Kompleksowa obsługa wesel' },
        { dishName: 'Catering firmowy', image: '🏢', description: 'Profesjonalna obsługa eventów biznesowych' }
      ]
    },
    {
      id: '4',
      name: 'Anna Kowalczyk',
      role: 'Specjalistka od kuchni regionalnej',
      specialties: ['regionalna', 'tradycyjna-polska'],
      experience: 20,
      description: 'Ekspertka od regionalnych smaków Mazowsza. Przygotowuje potrawy według staropolskich receptur.',
      avatar: '🌾',
      skills: ['Żurek staropolski', 'Kiełbasa swojska', 'Krupnik', 'Smalec', 'Oscypek'],
      certifications: ['Certyfikat tradycyjnej żywności'],
      availableDays: ['poniedziałek', 'wtorek', 'środa', 'sobota'],
      hourlyRate: 50,
      isAvailable: true,
      portfolio: [
        { dishName: 'Żurek w chlebie', image: '🍞', description: 'Tradycyjny żurek mazowiecki' },
        { dishName: 'Smalec ze skwarkami', image: '🥓', description: 'Domowy smalec z cebulką' },
        { dishName: 'Kiełbasa z grilla', image: '🌭', description: 'Swojska kiełbasa grillowana' }
      ]
    }
  ];

  // Usługi cateringowe
  const services: CateringService[] = [
    {
      id: 'gotowanie-na-miejscu',
      type: 'gotowanie-na-miejscu',
      name: 'Gotowanie na miejscu',
      description: 'Nasza kucharza przyjedzie do Państwa i przygotuje świeże posiłki w Państwa kuchni',
      icon: '👩‍🍳',
      basePrice: 120,
      priceUnit: 'za godzinę + produkty',
      minPeople: 4,
      maxPeople: 20,
      preparationTime: 3,
      duration: 4,
      availableChefs: ['1', '2', '4'],
      includes: ['Zakupy produktów', 'Przygotowanie posiłków', 'Podstawowe sprzątanie'],
      optionalExtras: [
        { name: 'Obsługa gości przy stole', price: 30, unit: 'za godzinę' },
        { name: 'Aranżacja stołu', price: 50, unit: 'ryczałt' },
        { name: 'Dodatkowa pomoc kuchenna', price: 25, unit: 'za godzinę' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'regionalna'],
      suitableFor: ['urodziny', 'rocznica', 'impreza-rodzinna', 'spotkanie-firmowe']
    },
    {
      id: 'gotowe-posilki',
      type: 'gotowe-posiłki',
      name: 'Dostawa gotowych posiłków',
      description: 'Przygotowujemy i dostarczamy gotowe, ciepłe posiłki w termosach',
      icon: '🚗',
      basePrice: 25,
      priceUnit: 'za osobę',
      minPeople: 10,
      maxPeople: 100,
      preparationTime: 2,
      duration: 1,
      availableChefs: ['1', '2', '3', '4'],
      includes: ['Przygotowanie posiłków', 'Dostawa', 'Opakowanie termiczne', 'Jednorazowe naczynia'],
      optionalExtras: [
        { name: 'Porcelana zamiast jednorazówek', price: 5, unit: 'za osobę' },
        { name: 'Obsługa podawania', price: 80, unit: 'ryczałt' },
        { name: 'Dodatkowy deser', price: 8, unit: 'za osobę' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'regionalna', 'dla-dzieci'],
      suitableFor: ['chrzciny', 'komunia', 'piknik', 'wydarzenie-kulturalne']
    },
    {
      id: 'obsługa-imprezy',
      type: 'obsługa-imprezy',
      name: 'Pełna obsługa imprezy',
      description: 'Kompleksowa organizacja wydarzenia - od menu po obsługę gości',
      icon: '🎉',
      basePrice: 80,
      priceUnit: 'za osobę',
      minPeople: 20,
      maxPeople: 150,
      preparationTime: 14,
      duration: 8,
      availableChefs: ['3', '1', '2'],
      includes: ['Planowanie menu', 'Zakupy', 'Gotowanie', 'Obsługa', 'Sprzątanie', 'Dekoracje podstawowe'],
      optionalExtras: [
        { name: 'DJ/muzyka', price: 300, unit: 'ryczałt' },
        { name: 'Fotograf', price: 400, unit: 'ryczałt' },
        { name: 'Dekoracje premium', price: 15, unit: 'za osobę' },
        { name: 'Bar alkoholowy', price: 200, unit: 'ryczałt' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'międzynarodowa', 'wegetariańska'],
      suitableFor: ['wesele', 'rocznica', 'konferencja', 'inne']
    },
    {
      id: 'pomoc-organizacyjna',
      type: 'pomoc-organizacyjna',
      name: 'Pomoc organizacyjna',
      description: 'Wsparcie w organizacji wydarzenia - doradztwo, planowanie, koordynacja',
      icon: '📋',
      basePrice: 200,
      priceUnit: 'ryczałt konsultacji',
      minPeople: 1,
      maxPeople: 200,
      preparationTime: 7,
      duration: 2,
      availableChefs: ['3'],
      includes: ['Konsultacja', 'Plan wydarzenia', 'Lista zakupów', 'Harmonogram', 'Wsparcie telefoniczne'],
      optionalExtras: [
        { name: 'Dodatkowe konsultacje', price: 50, unit: 'za godzinę' },
        { name: 'Koordynacja w dniu wydarzenia', price: 150, unit: 'za dzień' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'międzynarodowa', 'wegetariańska', 'wegańska'],
      suitableFor: ['wesele', 'chrzciny', 'komunia', 'urodziny', 'konferencja', 'inne']
    },
    {
      id: 'wykladanie-potraw',
      type: 'wykładanie-potraw',
      name: 'Wykładanie i prezentacja potraw',
      description: 'Profesjonalne ułożenie i prezentacja potraw na stołach lub w formie bufetu',
      icon: '🍽️',
      basePrice: 15,
      priceUnit: 'za osobę',
      minPeople: 15,
      maxPeople: 80,
      preparationTime: 1,
      duration: 3,
      availableChefs: ['3', '2'],
      includes: ['Aranżacja stołów', 'Wykładanie potraw', 'Dekoracje kulinarne', 'Podstawowa obsługa'],
      optionalExtras: [
        { name: 'Świece i dekoracje', price: 3, unit: 'za osobę' },
        { name: 'Kwiaty na stoły', price: 40, unit: 'za stół' },
        { name: 'Prowadzenie bufetu', price: 60, unit: 'za godzinę' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'międzynarodowa'],
      suitableFor: ['wesele', 'konferencja', 'spotkanie-firmowe', 'inne']
    },
    {
      id: 'warsztaty-kulinarne',
      type: 'warsztaty-kulinarne',
      name: 'Warsztaty kulinarne',
      description: 'Nauka gotowania tradycyjnych potraw pod okiem doświadczonych kucharek',
      icon: '👨‍🏫',
      basePrice: 80,
      priceUnit: 'za osobę',
      minPeople: 6,
      maxPeople: 12,
      preparationTime: 7,
      duration: 4,
      availableChefs: ['1', '4'],
      includes: ['Instruktaż', 'Przepisy', 'Wszystkie składniki', 'Degustacja', 'Certificat ukończenia'],
      optionalExtras: [
        { name: 'Książka z przepisami', price: 25, unit: 'za osobę' },
        { name: 'Dodatkowe przepisy', price: 15, unit: 'za przepis' }
      ],
      cuisineTypes: ['tradycyjna-polska', 'regionalna'],
      suitableFor: ['inne', 'impreza-rodzinna']
    }
  ];

  // Pakiety eventowe
  const eventPackages: EventPackage[] = [
    {
      id: 'wesele-tradycyjne',
      name: 'Wesele Tradycyjne',
      description: 'Kompletny pakiet na tradycyjne polskie wesele z regionalnymi smakami',
      eventTypes: ['wesele'],
      services: ['obsługa-imprezy', 'wykladanie-potraw'],
      sampleMenu: ['rosół', 'kotlet-schabowy', 'pierogi', 'tort-weselny'],
      price: 120,
      minGuests: 50,
      maxGuests: 150,
      duration: 10,
      includes: ['Menu 3-daniowe', 'Tort weselny', 'Obsługa 10h', 'Dekoracje', 'Koordynator'],
      image: '💒',
      isPopular: true
    },
    {
      id: 'chrzciny-rodzinne',
      name: 'Chrzciny Rodzinne',
      description: 'Kameralne przyjęcie chrzcielne w gronie najbliższych',
      eventTypes: ['chrzciny'],
      services: ['gotowanie-na-miejscu', 'pomoc-organizacyjna'],
      sampleMenu: ['rosół', 'kotlet-z-kurczaka', 'mizeria', 'sernik'],
      price: 60,
      minGuests: 10,
      maxGuests: 30,
      duration: 6,
      includes: ['Menu 2-daniowe', 'Tort na zamówienie', 'Obsługa 6h', 'Podstawowe dekoracje'],
      image: '👶',
      isPopular: true
    },
    {
      id: 'komunia-elegancka',
      name: 'Komunia Elegancka',
      description: 'Uroczyste przyjęcie komunijne z wykwintnym menu',
      eventTypes: ['komunia'],
      services: ['obsługa-imprezy', 'wykladanie-potraw'],
      sampleMenu: ['krem-pomidorowy', 'schab-w-sosie', 'ziemniaki', 'tort-komunijny'],
      price: 85,
      minGuests: 20,
      maxGuests: 60,
      duration: 8,
      includes: ['Menu 3-daniowe', 'Tort komunijny', 'Obsługa 8h', 'Eleganckie dekoracje'],
      image: '⛪',
      isPopular: true
    },
    {
      id: 'impreza-firmowa',
      name: 'Event Firmowy',
      description: 'Profesjonalny catering na spotkania biznesowe i konferencje',
      eventTypes: ['spotkanie-firmowe', 'konferencja'],
      services: ['gotowe-posilki', 'obsługa-imprezy'],
      sampleMenu: ['bufet-zimny', 'coffee-break', 'lunch-biznesowy'],
      price: 45,
      minGuests: 15,
      maxGuests: 100,
      duration: 6,
      includes: ['Bufet', 'Coffee break', 'Obsługa 6h', 'Profesjonalna prezentacja'],
      image: '🏢',
      isPopular: false
    }
  ];

  const tabs = [
    { id: 'usługi', label: '🍽️ Usługi Cateringowe', icon: '🍽️' },
    { id: 'zespol', label: '👩‍🍳 Nasz Zespół', icon: '👩‍🍳' },
    { id: 'pakiety', label: '📦 Pakiety Eventowe', icon: '📦' },
    { id: 'rezerwacja', label: '📅 Rezerwacja', icon: '📅' },
    { id: 'cennik', label: '💰 Cennik', icon: '💰' },
    { id: 'galeria', label: '📸 Realizacje', icon: '📸' }
  ];

  const getServiceIcon = (type: CateringServiceType): string => {
    const icons = {
      'gotowanie-na-miejscu': '👩‍🍳',
      'gotowe-posiłki': '🚗',
      'obsługa-imprezy': '🎉',
      'pomoc-organizacyjna': '📋',
      'wykładanie-potraw': '🍽️',
      'pełny-catering': '🍴',
      'warsztaty-kulinarne': '👨‍🏫',
      'catering-dietetyczny': '🥗'
    };
    return icons[type] || '🍽️';
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('pl-PL', {
      style: 'currency',
      currency: 'PLN',
      minimumFractionDigits: 0
    }).format(price);
  };

  const renderServicesTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Nasze Usługi Cateringowe</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Oferujemy szeroki zakres usług cateringowych dopasowanych do Państwa potrzeb. 
          Od intymnych rodzinnych spotkań po wielkie wydarzenia - jesteśmy gotowe pomóc!
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="p-6">
              <div className="text-4xl mb-4 text-center">{service.icon}</div>
              <h3 className="text-xl font-bold text-emerald-800 mb-3 text-center">{service.name}</h3>
              <p className="text-gray-600 mb-4 text-sm">{service.description}</p>
              
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Cena:</span>
                  <span className="font-semibold text-emerald-600">
                    {formatPrice(service.basePrice)} {service.priceUnit}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Liczba osób:</span>
                  <span className="font-semibold">{service.minPeople}-{service.maxPeople}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Wyprzedzenie:</span>
                  <span className="font-semibold">{service.preparationTime} dni</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-sm text-emerald-700 mb-2">W cenie:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {service.includes.slice(0, 3).map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-emerald-500 mr-2">✓</span>
                      {item}
                    </li>
                  ))}
                  {service.includes.length > 3 && (
                    <li className="text-emerald-600 font-semibold">+ {service.includes.length - 3} więcej</li>
                  )}
                </ul>
              </div>

              <button 
                onClick={() => {
                  setSelectedService(service.id);
                  setActiveTab('rezerwacja');
                }}
                className="w-full bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-semibold"
              >
                Wybierz usługę
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeamTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Poznaj Nasz Zespół</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Nasze doświadczone panie z Koła Gospodyń Wiejskich to prawdziwe mistrzynię w kuchni. 
          Każda z nich wnosi swoje unikalne umiejętności i wieloletnie doświadczenie.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {chefs.map((chef) => (
          <div key={chef.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="p-6">
              <div className="flex items-start space-x-4 mb-4">
                <div className="text-6xl">{chef.avatar}</div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-emerald-800 mb-1">{chef.name}</h3>
                  <p className="text-emerald-600 font-semibold text-sm mb-2">{chef.role}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <span>🎓 {chef.experience} lat doświadczenia</span>
                    <span className={`px-2 py-1 rounded-full text-xs ${chef.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {chef.isAvailable ? 'Dostępna' : 'Zajęta'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 mb-4 text-sm">{chef.description}</p>

              <div className="mb-4">
                <h4 className="font-semibold text-sm text-emerald-700 mb-2">Specjalności:</h4>
                <div className="flex flex-wrap gap-2">
                  {chef.skills.map((skill, index) => (
                    <span key={index} className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full text-xs">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-sm text-emerald-700 mb-2">Portfolio:</h4>
                <div className="grid grid-cols-3 gap-2">
                  {chef.portfolio.map((dish, index) => (
                    <div key={index} className="text-center p-2 bg-gray-50 rounded-lg">
                      <div className="text-2xl mb-1">{dish.image}</div>
                      <p className="text-xs font-semibold text-gray-700">{dish.dishName}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-sm">
                  <span className="text-gray-500">Stawka:</span>
                  <span className="font-bold text-emerald-600 ml-2">
                    {formatPrice(chef.hourlyRate)}/h
                  </span>
                </div>
                <button className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm font-semibold">
                  Sprawdź dostępność
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderPackagesTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Pakiety Eventowe</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Gotowe rozwiązania dla najpopularniejszych wydarzeń. Każdy pakiet można dostosować do Państwa potrzeb.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {eventPackages.map((pkg) => (
          <div key={pkg.id} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border-2 ${pkg.isPopular ? 'border-amber-400' : 'border-emerald-100'}`}>
            {pkg.isPopular && (
              <div className="bg-amber-400 text-amber-900 text-center py-2 text-sm font-bold rounded-t-xl">
                ⭐ NAJPOPULARNIEJSZY
              </div>
            )}
            <div className="p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{pkg.image}</div>
                <h3 className="text-xl font-bold text-emerald-800 mb-2">{pkg.name}</h3>
                <p className="text-gray-600 text-sm">{pkg.description}</p>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Cena za osobę:</span>
                  <span className="font-bold text-emerald-600 text-lg">{formatPrice(pkg.price)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Liczba gości:</span>
                  <span className="font-semibold">{pkg.minGuests}-{pkg.maxGuests} osób</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Czas trwania:</span>
                  <span className="font-semibold">{pkg.duration} godzin</span>
                </div>
              </div>

              <div className="mb-4">
                <h4 className="font-semibold text-sm text-emerald-700 mb-2">W pakiecie:</h4>
                <ul className="text-xs text-gray-600 space-y-1">
                  {pkg.includes.map((item, index) => (
                    <li key={index} className="flex items-center">
                      <span className="text-emerald-500 mr-2">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button className="bg-emerald-600 text-white py-2 px-4 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-semibold text-sm">
                  Wybierz pakiet
                </button>
                <button className="border border-emerald-600 text-emerald-600 py-2 px-4 rounded-lg hover:bg-emerald-50 transition-colors duration-200 font-semibold text-sm">
                  Szczegóły
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderBookingTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Rezerwacja Usług</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Skontaktuj się z nami aby omówić szczegóły Państwa wydarzenia. 
          Nasze doświadczone panie chętnie pomogą w organizacji.
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg border border-emerald-100 p-8">
          <form className="space-y-6">
            {/* Dane kontaktowe */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-emerald-700 mb-2">
                  Imię i Nazwisko *
                </label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Wprowadź swoje imię i nazwisko"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-emerald-700 mb-2">
                  Telefon *
                </label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="+48 123 456 789"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-700 mb-2">
                Email
              </label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="twoj@email.pl"
              />
            </div>

            {/* Szczegóły wydarzenia */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-emerald-700 mb-2">
                  Data wydarzenia *
                </label>
                <input
                  type="date"
                  className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-emerald-700 mb-2">
                  Liczba gości *
                </label>
                <input
                  type="number"
                  min="1"
                  className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Ile osób będzie na wydarzeniu?"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-700 mb-2">
                Typ wydarzenia
              </label>
              <select className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500">
                <option value="">Wybierz typ wydarzenia</option>
                <option value="wesele">Wesele</option>
                <option value="chrzciny">Chrzciny</option>
                <option value="komunia">Komunia Święta</option>
                <option value="urodziny">Urodziny</option>
                <option value="rocznica">Rocznica</option>
                <option value="spotkanie-firmowe">Spotkanie firmowe</option>
                <option value="inne">Inne</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-700 mb-2">
                Preferowana usługa
              </label>
              <div className="grid md:grid-cols-2 gap-3">
                {services.slice(0, 4).map((service) => (
                  <label key={service.id} className="flex items-center space-x-3 p-3 border border-emerald-200 rounded-lg hover:bg-emerald-50 cursor-pointer">
                    <input
                      type="radio"
                      name="service"
                      value={service.id}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-lg">{service.icon}</span>
                    <span className="text-sm font-medium">{service.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-emerald-700 mb-2">
                Dodatkowe informacje
              </label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                placeholder="Opisz swoje oczekiwania, preferencje kulinarne, szczegóły wydarzenia..."
              ></textarea>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="privacy"
                className="text-emerald-600 focus:ring-emerald-500"
              />
              <label htmlFor="privacy" className="text-sm text-gray-600">
                Zgadzam się na przetwarzanie danych osobowych w celu kontaktu
              </label>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-emerald-600 text-white px-8 py-3 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-bold text-lg"
              >
                🍽️ Wyślij zapytanie
              </button>
            </div>
          </form>
        </div>

        {/* Informacje kontaktowe */}
        <div className="mt-8 bg-emerald-50 rounded-xl p-6">
          <h3 className="text-xl font-bold text-emerald-800 mb-4 text-center">
            📞 Lub skontaktuj się bezpośrednio
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl mb-2">📱</div>
              <p className="font-semibold text-emerald-700">Telefon</p>
              <p className="text-gray-600">+48 123 456 789</p>
            </div>
            <div>
              <div className="text-2xl mb-2">✉️</div>
              <p className="font-semibold text-emerald-700">Email</p>
              <p className="text-gray-600">catering@kgw-grzegorzowka.pl</p>
            </div>
            <div>
              <div className="text-2xl mb-2">🕒</div>
              <p className="font-semibold text-emerald-700">Godziny kontaktu</p>
              <p className="text-gray-600">Pn-Pt: 9:00-17:00</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPricingTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Cennik Usług</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Orientacyjny cennik naszych usług. Ostateczna cena ustalana jest indywidualnie w zależności 
          od szczegółów wydarzenia i wybranych opcji.
        </p>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-6">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg border border-emerald-100 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className="text-3xl">{service.icon}</span>
                <div>
                  <h3 className="text-lg font-bold text-emerald-800">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.description}</p>
                </div>
              </div>

              <div className="bg-emerald-50 rounded-lg p-4 mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-emerald-700">Cena podstawowa:</span>
                  <span className="text-xl font-bold text-emerald-600">
                    {formatPrice(service.basePrice)}
                  </span>
                </div>
                <p className="text-sm text-emerald-600">{service.priceUnit}</p>
                <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                  <div>
                    <span className="text-gray-500">Min. osób:</span>
                    <span className="font-semibold ml-2">{service.minPeople}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Max. osób:</span>
                    <span className="font-semibold ml-2">{service.maxPeople}</span>
                  </div>
                </div>
              </div>

              {service.optionalExtras.length > 0 && (
                <div>
                  <h4 className="font-semibold text-emerald-700 mb-2">Dodatkowe opcje:</h4>
                  <ul className="space-y-1">
                    {service.optionalExtras.map((extra, index) => (
                      <li key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">{extra.name}</span>
                        <span className="font-semibold text-emerald-600">
                          +{formatPrice(extra.price)} {extra.unit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 bg-amber-50 rounded-xl p-6 border border-amber-200">
          <h3 className="text-xl font-bold text-amber-800 mb-4 text-center">
            ℹ️ Ważne informacje o cenach
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <ul className="space-y-2 text-amber-700">
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Ceny są orientacyjne i mogą się różnić w zależności od szczegółów wydarzenia
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Koszty produktów spożywczych doliczane są dodatkowo
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Możliwe rabaty dla stałych klientów i większych wydarzeń
              </li>
            </ul>
            <ul className="space-y-2 text-amber-700">
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Wszystkie ceny zawierają 23% VAT
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Wycena końcowa po konsultacji telefonicznej
              </li>
              <li className="flex items-center">
                <span className="text-amber-500 mr-2">•</span>
                Możliwość płatności gotówką lub przelewem
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGalleryTab = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-emerald-800 mb-4">Nasze Realizacje</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Galeria zdjęć z naszych wydarzeń i przykłady potraw, które przygotowujemy.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Przykładowe realizacje */}
        {[
          { type: 'Wesele w Grzegorzówce', image: '💒', description: '120 gości, tradycyjne menu polskie' },
          { type: 'Chrzciny rodzinne', image: '👶', description: '25 gości, domowa atmosfera' },
          { type: 'Komunia święta', image: '⛪', description: '50 gości, elegancka oprawa' },
          { type: 'Urodziny 80-lecia', image: '🎂', description: '40 gości, tort na zamówienie' },
          { type: 'Spotkanie firmowe', image: '🏢', description: '35 osób, profesjonalny catering' },
          { type: 'Warsztaty kulinarne', image: '👨‍🏫', description: '12 uczestników, nauka pierogarstwa' },
          { type: 'Piknik rodzinny', image: '🌳', description: '60 osób, grill i tradycyjne potrawy' },
          { type: 'Impreza okolicznościowa', image: '🎉', description: '80 gości, pełna obsługa' },
          { type: 'Catering dietetyczny', image: '🥗', description: '15 osób, menu bezglutenowe' }
        ].map((event, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="p-6 text-center">
              <div className="text-6xl mb-4">{event.image}</div>
              <h3 className="text-lg font-bold text-emerald-800 mb-2">{event.type}</h3>
              <p className="text-gray-600 text-sm">{event.description}</p>
              <button className="mt-4 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200 text-sm font-semibold">
                Zobacz więcej
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-emerald-50 rounded-xl p-6">
        <h3 className="text-xl font-bold text-emerald-800 mb-4 text-center">
          📸 Chcesz zobaczyć więcej zdjęć?
        </h3>
        <p className="text-center text-gray-600 mb-4">
          Odwiedź nasz profil na Facebook lub skontaktuj się z nami, aby otrzymać więcej zdjęć z naszych realizacji.
        </p>
        <div className="flex justify-center space-x-4">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-semibold">
            Facebook
          </button>
          <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition-colors duration-200 font-semibold">
            Kontakt
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'usługi':
        return renderServicesTab();
      case 'zespol':
        return renderTeamTab();
      case 'pakiety':
        return renderPackagesTab();
      case 'rezerwacja':
        return renderBookingTab();
      case 'cennik':
        return renderPricingTab();
      case 'galeria':
        return renderGalleryTab();
      default:
        return renderServicesTab();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-6xl mb-4">🍽️</div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Catering & Obsługa Wydarzeń
          </h1>
          <p className="text-xl md:text-2xl mb-6 opacity-90">
            KGW Grzegorzówka - Tradycyjne Smaki na Każdą Okazję
          </p>
          <p className="text-lg opacity-80 max-w-3xl mx-auto">
            Oferujemy profesjonalne usługi cateringowe z pasją do tradycyjnej polskiej kuchni. 
            Nasze doświadczone panie z Koła Gospodyń zadbają o każdy szczegół Państwa wydarzenia.
          </p>
        </div>
      </div>

      {/* Nawigacja */}
      <div className="bg-white shadow-md sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center space-x-1 py-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'text-emerald-600 hover:bg-emerald-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Główna zawartość */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {renderContent()}
      </div>

      {/* Stopka cateringu */}
      <div className="bg-emerald-800 text-white py-12 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h3 className="text-2xl font-bold mb-4">Gotowi na Wyjątkowe Wydarzenie?</h3>
          <p className="text-lg mb-6 opacity-90">
            Skontaktuj się z nami już dziś i pozwól nam zadbać o kulinarne doznania Twoich gości!
          </p>
          <div className="flex flex-wrap justify-center space-x-4">
            <button 
              onClick={() => setActiveTab('rezerwacja')}
              className="bg-white text-emerald-800 px-8 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors duration-200"
            >
              📅 Zarezerwuj teraz
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-emerald-800 transition-colors duration-200">
              📞 Zadzwoń: +48 123 456 789
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CateringPage;