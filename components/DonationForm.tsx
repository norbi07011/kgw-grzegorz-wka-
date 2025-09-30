import React, { useState, useEffect } from 'react';
import { DonationFormData, DonationItem, DonationCategory, DonationCondition, CharityRecipient, StorageLocation } from '../types';

const DonationForm: React.FC = () => {
  const [formData, setFormData] = useState<DonationFormData>({
    donorName: '',
    donorEmail: '',
    donorPhone: '',
    donorAddress: '',
    items: [],
    preferredDeliveryDate: '',
    needsTransport: false,
    canDropOff: true,
    availableDays: [],
    availableTimeSlots: [],
    specialRequests: '',
    isRecurringDonor: false,
    allowPublicRecognition: false,
    dataProcessingConsent: false,
    contactConsent: false,
    saveDetails: false
  });

  const [currentItem, setCurrentItem] = useState<Partial<DonationItem>>({
    category: 'odzież',
    subcategory: '',
    description: '',
    condition: 'dobre',
    quantity: 1,
    unit: 'sztuk',
    estimatedValue: 0
  });

  const [showItemForm, setShowItemForm] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState(1);

  // Predefiniowane opcje
  const categories: { value: DonationCategory; label: string; subcategories: string[] }[] = [
    {
      value: 'odzież',
      label: '👕 Odzież',
      subcategories: ['Kurtki zimowe', 'Swetry', 'Spodnie', 'Sukienki', 'Buty', 'Bielizna', 'Ubrania dziecięce', 'Akcesoria (czapki, rękawiczki)']
    },
    {
      value: 'zabawki',
      label: '🧸 Zabawki',
      subcategories: ['Pluszaki', 'Klocki', 'Gry planszowe', 'Puzzle', 'Lalki', 'Samochodziki', 'Gry edukacyjne', 'Instrumenty muzyczne']
    },
    {
      value: 'artykuły-szkolne',
      label: '📚 Artykuły szkolne',
      subcategories: ['Zeszyty', 'Długopisy', 'Ołówki', 'Kredki', 'Farby', 'Plecaki', 'Piórniki', 'Kalkulatory']
    },
    {
      value: 'spożywcze',
      label: '🥫 Artykuły spożywcze',
      subcategories: ['Konserwy', 'Makarony', 'Kasze', 'Oleje', 'Słodycze', 'Karma dla zwierząt', 'Produkty higieniczne', 'Napoje']
    },
    {
      value: 'higieniczne',
      label: '🧴 Artykuły higieniczne',
      subcategories: ['Szampony', 'Mydła', 'Pasta do zębów', 'Szczoteczki', 'Dezodoranty', 'Kremy', 'Pieluchy', 'Podpaski']
    },
    {
      value: 'meble',
      label: '🛋️ Meble',
      subcategories: ['Krzesła', 'Stoły', 'Łóżka', 'Szafy', 'Komody', 'Biurka', 'Regały', 'Inne meble']
    },
    {
      value: 'elektronika',
      label: '💻 Elektronika',
      subcategories: ['Laptopy', 'Tablety', 'Telefony', 'Telewizory', 'Drukarki', 'Kable', 'Ładowarki', 'Inne urządzenia']
    },
    {
      value: 'książki',
      label: '📖 Książki',
      subcategories: ['Książki dla dzieci', 'Literatura piękna', 'Podręczniki', 'Encyklopedie', 'Komiksy', 'Audiobooki', 'Czasopisma']
    },
    {
      value: 'artykuły-dla-zwierząt',
      label: '🐕 Artykuły dla zwierząt',
      subcategories: ['Karma sucha', 'Karma mokra', 'Smycze', 'Obroże', 'Zabawki dla zwierząt', 'Koce', 'Miski', 'Legowiska']
    },
    {
      value: 'inne',
      label: '📦 Inne',
      subcategories: ['Rośliny', 'Doniczki', 'Narzędzia', 'Materiały biurowe', 'Artykuły dekoracyjne', 'Sport i rekreacja', 'Inne przedmioty']
    }
  ];

  const conditions: { value: DonationCondition; label: string; description: string }[] = [
    { value: 'nowe', label: '✨ Nowe', description: 'Nieużywane, z metkami' },
    { value: 'bardzo-dobre', label: '⭐ Bardzo dobre', description: 'Minimalne ślady użytkowania' },
    { value: 'dobre', label: '👍 Dobre', description: 'Używane, w dobrym stanie' },
    { value: 'zadowalające', label: '🆗 Zadowalające', description: 'Widoczne ślady użytkowania, ale funkcjonalne' }
  ];

  const timeSlots = [
    '8:00-10:00', '10:00-12:00', '12:00-14:00', 
    '14:00-16:00', '16:00-18:00', '18:00-20:00'
  ];

  const weekDays = [
    'Poniedziałek', 'Wtorek', 'Środa', 'Czwartek', 
    'Piątek', 'Sobota', 'Niedziela'
  ];

  // Zapisywanie i odczytywanie danych
  useEffect(() => {
    const savedData = localStorage.getItem('donationFormData');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        setFormData(parsed);
      } catch (error) {
        console.error('Błąd wczytywania zapisanych danych:', error);
      }
    }
  }, []);

  const saveFormData = () => {
    localStorage.setItem('donationFormData', JSON.stringify(formData));
  };

  const addItem = () => {
    if (!currentItem.category || !currentItem.description || !currentItem.quantity) {
      setErrors({ item: 'Wypełnij wszystkie wymagane pola przedmiotu' });
      return;
    }

    const newItem: DonationItem = {
      id: Date.now().toString(),
      category: currentItem.category!,
      subcategory: currentItem.subcategory || '',
      description: currentItem.description!,
      condition: currentItem.condition || 'dobre',
      quantity: currentItem.quantity!,
      unit: currentItem.unit || 'sztuk',
      estimatedValue: currentItem.estimatedValue || 0,
      specialInstructions: currentItem.specialInstructions
    };

    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));

    setCurrentItem({
      category: 'odzież',
      subcategory: '',
      description: '',
      condition: 'dobre',
      quantity: 1,
      unit: 'sztuk',
      estimatedValue: 0
    });

    setShowItemForm(false);
    setErrors({});
  };

  const removeItem = (itemId: string) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== itemId)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Walidacja
    const newErrors: Record<string, string> = {};
    
    if (!formData.donorName) newErrors.donorName = 'Imię i nazwisko jest wymagane';
    if (!formData.donorEmail) newErrors.donorEmail = 'Email jest wymagany';
    if (!formData.donorPhone) newErrors.donorPhone = 'Telefon jest wymagany';
    if (!formData.donorAddress) newErrors.donorAddress = 'Adres jest wymagany';
    if (formData.items.length === 0) newErrors.items = 'Dodaj przynajmniej jeden przedmiot';
    if (!formData.preferredDeliveryDate) newErrors.preferredDeliveryDate = 'Data przekazania jest wymagana';
    if (!formData.dataProcessingConsent) newErrors.dataProcessingConsent = 'Zgoda na przetwarzanie danych jest wymagana';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Symulacja wysyłania formularza
    console.log('Dane formularza:', formData);
    alert('Zgłoszenie zostało wysłane! Skontaktujemy się z Państwem w ciągu 2 dni roboczych.');
    
    // Czyszczenie formularza
    setFormData({
      donorName: '',
      donorEmail: '',
      donorPhone: '',
      donorAddress: '',
      items: [],
      preferredDeliveryDate: '',
      needsTransport: false,
      canDropOff: true,
      availableDays: [],
      availableTimeSlots: [],
      specialRequests: '',
      isRecurringDonor: false,
      allowPublicRecognition: false,
      dataProcessingConsent: false,
      contactConsent: false,
      saveDetails: false
    });
    
    localStorage.removeItem('donationFormData');
    setStep(1);
  };

  const renderStepIndicator = () => (
    <div className="flex justify-center mb-8">
      <div className="flex items-center space-x-4">
        {[1, 2, 3].map(stepNumber => (
          <React.Fragment key={stepNumber}>
            <div className={`flex items-center justify-center w-10 h-10 rounded-full font-bold ${
              step >= stepNumber 
                ? 'bg-gradient-to-r from-red-500 to-pink-500 text-white' 
                : 'bg-gray-200 text-gray-500'
            }`}>
              {stepNumber}
            </div>
            {stepNumber < 3 && (
              <div className={`w-12 h-1 ${
                step > stepNumber ? 'bg-gradient-to-r from-red-500 to-pink-500' : 'bg-gray-200'
              }`}></div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold gradient-text mb-2">Dane kontaktowe</h3>
        <p className="text-slate-600">Podaj swoje dane, abyśmy mogli się skontaktować</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Imię i nazwisko *
          </label>
          <input
            type="text"
            value={formData.donorName}
            onChange={(e) => setFormData(prev => ({ ...prev, donorName: e.target.value }))}
            className="form-input w-full"
            placeholder="Jan Kowalski"
          />
          {errors.donorName && <p className="text-red-500 text-sm mt-1">{errors.donorName}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            value={formData.donorEmail}
            onChange={(e) => setFormData(prev => ({ ...prev, donorEmail: e.target.value }))}
            className="form-input w-full"
            placeholder="jan.kowalski@email.com"
          />
          {errors.donorEmail && <p className="text-red-500 text-sm mt-1">{errors.donorEmail}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Telefon *
          </label>
          <input
            type="tel"
            value={formData.donorPhone}
            onChange={(e) => setFormData(prev => ({ ...prev, donorPhone: e.target.value }))}
            className="form-input w-full"
            placeholder="+48 123 456 789"
          />
          {errors.donorPhone && <p className="text-red-500 text-sm mt-1">{errors.donorPhone}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Adres *
          </label>
          <input
            type="text"
            value={formData.donorAddress}
            onChange={(e) => setFormData(prev => ({ ...prev, donorAddress: e.target.value }))}
            className="form-input w-full"
            placeholder="ul. Przykładowa 123, Grzegorzówka"
          />
          {errors.donorAddress && <p className="text-red-500 text-sm mt-1">{errors.donorAddress}</p>}
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={() => { setStep(2); saveFormData(); }}
          className="btn btn-primary"
          disabled={!formData.donorName || !formData.donorEmail || !formData.donorPhone || !formData.donorAddress}
        >
          Dalej - Dodaj przedmioty
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold gradient-text mb-2">Przekazywane przedmioty</h3>
        <p className="text-slate-600">Dodaj wszystkie przedmioty, które chcesz przekazać</p>
      </div>

      {/* Lista dodanych przedmiotów */}
      {formData.items.length > 0 && (
        <div className="mb-8">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">Dodane przedmioty ({formData.items.length})</h4>
          <div className="space-y-4">
            {formData.items.map(item => (
              <div key={item.id} className="bg-white border-2 border-green-100 rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-medium">
                        {categories.find(cat => cat.value === item.category)?.label}
                      </span>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm">
                        {conditions.find(cond => cond.value === item.condition)?.label}
                      </span>
                    </div>
                    <h5 className="font-semibold text-slate-800">{item.description}</h5>
                    {item.subcategory && (
                      <p className="text-sm text-slate-600">Kategoria: {item.subcategory}</p>
                    )}
                    <p className="text-sm text-slate-600">
                      Ilość: {item.quantity} {item.unit}
                      {item.estimatedValue > 0 && ` • Wartość: ${item.estimatedValue} zł`}
                    </p>
                    {item.specialInstructions && (
                      <p className="text-sm text-slate-500 italic">Uwagi: {item.specialInstructions}</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                    title="Usuń przedmiot"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formularz dodawania przedmiotu */}
      {!showItemForm ? (
        <div className="text-center">
          <button
            onClick={() => setShowItemForm(true)}
            className="btn btn-info"
          >
            📦 Dodaj przedmiot
          </button>
        </div>
      ) : (
        <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-slate-800 mb-4">Dodaj nowy przedmiot</h4>
          
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Kategoria *</label>
              <select
                value={currentItem.category}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, category: e.target.value as DonationCategory, subcategory: '' }))}
                className="form-select w-full"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Podkategoria</label>
              <select
                value={currentItem.subcategory}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, subcategory: e.target.value }))}
                className="form-select w-full"
              >
                <option value="">Wybierz podkategorię</option>
                {currentItem.category && categories.find(cat => cat.value === currentItem.category)?.subcategories.map(sub => (
                  <option key={sub} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">Opis przedmiotu *</label>
              <textarea
                value={currentItem.description}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, description: e.target.value }))}
                className="form-textarea w-full h-20"
                placeholder="Szczegółowy opis przedmiotu, marka, rozmiar, kolor, stan..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Stan *</label>
              <select
                value={currentItem.condition}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, condition: e.target.value as DonationCondition }))}
                className="form-select w-full"
              >
                {conditions.map(condition => (
                  <option key={condition.value} value={condition.value}>
                    {condition.label} - {condition.description}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Ilość *</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  min="1"
                  value={currentItem.quantity || ''}
                  onChange={(e) => setCurrentItem(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                  className="form-input flex-1"
                />
                <select
                  value={currentItem.unit}
                  onChange={(e) => setCurrentItem(prev => ({ ...prev, unit: e.target.value }))}
                  className="form-select w-24"
                >
                  <option value="sztuk">szt.</option>
                  <option value="kg">kg</option>
                  <option value="litrów">l</option>
                  <option value="par">par</option>
                  <option value="kompletów">kpl.</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Szacunkowa wartość (zł)</label>
              <input
                type="number"
                min="0"
                value={currentItem.estimatedValue || ''}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, estimatedValue: parseFloat(e.target.value) || 0 }))}
                className="form-input w-full"
                placeholder="0"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Uwagi specjalne</label>
              <input
                type="text"
                value={currentItem.specialInstructions || ''}
                onChange={(e) => setCurrentItem(prev => ({ ...prev, specialInstructions: e.target.value }))}
                className="form-input w-full"
                placeholder="Np. wymaga prania, części brakuje..."
              />
            </div>
          </div>

          {errors.item && <p className="text-red-500 text-sm mb-4">{errors.item}</p>}

          <div className="flex gap-4">
            <button
              onClick={addItem}
              className="btn btn-success"
            >
              ✅ Dodaj przedmiot
            </button>
            <button
              onClick={() => { setShowItemForm(false); setErrors({}); }}
              className="btn btn-secondary"
            >
              Anuluj
            </button>
          </div>
        </div>
      )}

      {errors.items && <p className="text-red-500 text-sm text-center">{errors.items}</p>}

      <div className="flex justify-between">
        <button
          onClick={() => setStep(1)}
          className="btn btn-secondary"
        >
          ← Wróć
        </button>
        <button
          onClick={() => { setStep(3); saveFormData(); }}
          className="btn btn-primary"
          disabled={formData.items.length === 0}
        >
          Dalej - Szczegóły przekazania
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold gradient-text mb-2">Szczegóły przekazania</h3>
        <p className="text-slate-600">Ustal, jak i kiedy przekażesz dary</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">
            Preferowana data przekazania *
          </label>
          <input
            type="date"
            value={formData.preferredDeliveryDate}
            onChange={(e) => setFormData(prev => ({ ...prev, preferredDeliveryDate: e.target.value }))}
            className="form-input w-full"
            min={new Date().toISOString().split('T')[0]}
          />
          {errors.preferredDeliveryDate && <p className="text-red-500 text-sm mt-1">{errors.preferredDeliveryDate}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-4">Sposób przekazania</label>
          <div className="space-y-3">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.canDropOff}
                onChange={(e) => setFormData(prev => ({ ...prev, canDropOff: e.target.checked }))}
                className="form-checkbox mr-3"
              />
              <span className="text-slate-700">Mogę dostarczyć dary do punktu zbiórek</span>
            </label>
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={formData.needsTransport}
                onChange={(e) => setFormData(prev => ({ ...prev, needsTransport: e.target.checked }))}
                className="form-checkbox mr-3"
              />
              <span className="text-slate-700">Potrzebuję odbioru darów z mojego adresu</span>
            </label>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-4">Dostępne dni tygodnia</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {weekDays.map(day => (
            <label key={day} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.availableDays.includes(day)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData(prev => ({ ...prev, availableDays: [...prev.availableDays, day] }));
                  } else {
                    setFormData(prev => ({ ...prev, availableDays: prev.availableDays.filter(d => d !== day) }));
                  }
                }}
                className="form-checkbox mr-2"
              />
              <span className="text-slate-700 text-sm">{day}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-4">Preferowane godziny</label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {timeSlots.map(slot => (
            <label key={slot} className="flex items-center">
              <input
                type="checkbox"
                checked={formData.availableTimeSlots.includes(slot)}
                onChange={(e) => {
                  if (e.target.checked) {
                    setFormData(prev => ({ ...prev, availableTimeSlots: [...prev.availableTimeSlots, slot] }));
                  } else {
                    setFormData(prev => ({ ...prev, availableTimeSlots: prev.availableTimeSlots.filter(t => t !== slot) }));
                  }
                }}
                className="form-checkbox mr-2"
              />
              <span className="text-slate-700 text-sm">{slot}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-slate-700 mb-2">Dodatkowe informacje</label>
        <textarea
          value={formData.specialRequests}
          onChange={(e) => setFormData(prev => ({ ...prev, specialRequests: e.target.value }))}
          className="form-textarea w-full h-24"
          placeholder="Wszelkie dodatkowe informacje, specjalne życzenia, uwagi..."
        />
      </div>

      <div className="space-y-3">
        <label className="flex items-start">
          <input
            type="checkbox"
            checked={formData.isRecurringDonor}
            onChange={(e) => setFormData(prev => ({ ...prev, isRecurringDonor: e.target.checked }))}
            className="form-checkbox mr-3 mt-1"
          />
          <span className="text-slate-700">Jestem zainteresowany/a regularnym przekazywaniem darów</span>
        </label>
        
        <label className="flex items-start">
          <input
            type="checkbox"
            checked={formData.allowPublicRecognition}
            onChange={(e) => setFormData(prev => ({ ...prev, allowPublicRecognition: e.target.checked }))}
            className="form-checkbox mr-3 mt-1"
          />
          <span className="text-slate-700">Zgadzam się na publiczne podziękowanie (np. na stronie internetowej)</span>
        </label>
      </div>

      <div className="bg-gray-50 p-6 rounded-xl">
        <h4 className="font-semibold text-slate-800 mb-4">Wymagane zgody</h4>
        <div className="space-y-3">
          <label className="flex items-start">
            <input
              type="checkbox"
              checked={formData.dataProcessingConsent}
              onChange={(e) => setFormData(prev => ({ ...prev, dataProcessingConsent: e.target.checked }))}
              className="form-checkbox mr-3 mt-1"
            />
            <span className="text-slate-700">
              Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji zbiórki charytatywnej *
            </span>
          </label>
          {errors.dataProcessingConsent && <p className="text-red-500 text-sm">{errors.dataProcessingConsent}</p>}
          
          <label className="flex items-start">
            <input
              type="checkbox"
              checked={formData.contactConsent}
              onChange={(e) => setFormData(prev => ({ ...prev, contactConsent: e.target.checked }))}
              className="form-checkbox mr-3 mt-1"
            />
            <span className="text-slate-700">Zgadzam się na kontakt w sprawie przyszłych zbiórek</span>
          </label>

          <label className="flex items-start">
            <input
              type="checkbox"
              checked={formData.saveDetails}
              onChange={(e) => setFormData(prev => ({ ...prev, saveDetails: e.target.checked }))}
              className="form-checkbox mr-3 mt-1"
            />
            <span className="text-slate-700">Zapisz moje dane do przyszłych zgłoszeń</span>
          </label>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setStep(2)}
          className="btn btn-secondary"
        >
          ← Wróć
        </button>
        <button
          onClick={handleSubmit}
          className="btn btn-success"
          disabled={!formData.dataProcessingConsent}
        >
          📤 Wyślij zgłoszenie
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold gradient-text mb-4">Formularz Przekazania Darów</h2>
        <p className="text-xl text-slate-600">
          Wypełnij formularz, aby przekazać dary potrzebującym
        </p>
      </div>

      {renderStepIndicator()}

      <div className="bg-white rounded-3xl shadow-2xl border-4 border-gradient-to-r from-red-200 to-pink-200 p-8">
        {step === 1 && renderStep1()}
        {step === 2 && renderStep2()}
        {step === 3 && renderStep3()}
      </div>

      {/* Prefill notification */}
      {formData.saveDetails && (
        <div className="prefill-notification mt-6">
          <span>💾 Dane zostaną zapisane do przyszłych zgłoszeń</span>
          <button 
            onClick={() => localStorage.removeItem('donationFormData')}
            className="text-xs"
          >
            Wyczyść
          </button>
        </div>
      )}
    </div>
  );
};

export default DonationForm;