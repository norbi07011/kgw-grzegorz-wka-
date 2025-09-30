import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { CakeOrderFormData } from '../types';
import Tooltip from './Tooltip';

const CAKE_PRICES = {
  tort: {
    maly: 80,
    sredni: 120,
    duzy: 180,
    xl: 250
  },
  placek: {
    maly: 45,
    sredni: 65,
    duzy: 90,
    xl: 120
  },
  ciasto: {
    maly: 30,
    sredni: 45,
    duzy: 60,
    xl: 80
  },
  delivery: 15.00,
  decorationMultiplier: {
    prosta: 1.0,
    średnia: 1.3,
    bogata: 1.6,
    ekskluzywna: 2.0
  }
};

const USER_DATA_KEY = 'kgw-user-data-cake';

type FormField = keyof CakeOrderFormData | 'minQuantity';

const getInitialState = (): CakeOrderFormData => ({
  productType: 'tort',
  cakeType: '',
  size: 'sredni',
  servings: 8,
  doughType: 'biszkopt',
  customDoughType: '',
  fillingType: 'masło',
  customFilling: '',
  flavors: [],
  customFlavor: '',
  mainColor: '',
  accentColors: [],
  decorationType: 'prosta',
  decorationDetails: '',
  hasCandles: false,
  candleCount: 0,
  hasWriting: false,
  writingText: '',
  writingColor: '',
  hasFigurines: false,
  figurineDetails: '',
  hasFlowers: false,
  flowerType: '',
  hasPhoto: false,
  photoDescription: '',
  isGlutenFree: false,
  isVegan: false,
  isLactoseFree: false,
  isSugarFree: false,
  otherDietaryNeeds: '',
  budgetRange: '100-200',
  inspiration: '',
  referenceImage: undefined,
  deliveryDate: '',
  deliveryMethod: 'pickup',
  deliveryAddress: '',
  deliveryTime: '10:00',
  occasion: '',
  specialNotes: '',
  allergies: '',
  customerName: '',
  customerPhone: '',
  customerEmail: '',
  wantsInvoice: false,
  companyName: '',
  vatId: '',
  companyAddress: '',
  consent: false,
  saveDetails: false,
});

const CakeOrderForm: React.FC = () => {
  const { t } = useLanguage();
  
  const [formData, setFormData] = useState<CakeOrderFormData>(getInitialState());
  const [totalCost, setTotalCost] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefilledData, setPrefilledData] = useState<{name: string} | null>(null);
  const formRefs = useRef<Record<string, HTMLElement | null>>({});

  // Dostępne opcje
  const cakeTypes = [
    'urodzinowy', 'weselny', 'komunijny', 'rocznicowy', 'imieninowy', 
    'chrzciny', 'studniówka', 'rocznica ślubu', 'jubileusz', 'inne'
  ];

  const availableFlavors = [
    'waniliowy', 'czekoladowy', 'truskawkowy', 'malinowy', 'cytrynowy',
    'pomarańczowy', 'kawowy', 'karmelowy', 'kokosowy', 'bananowy',
    'rumowy', 'migdałowy', 'orzechowy', 'tiramisu', 'sernikowy'
  ];

  const availableColors = [
    'biały', 'różowy', 'czerwony', 'niebieski', 'żółty', 'zielony',
    'fioletowy', 'pomarańczowy', 'złoty', 'srebrny', 'czarny', 'brązowy'
  ];

  const timeOptions = {
    '08:00': '8:00',
    '09:00': '9:00',
    '10:00': '10:00',
    '11:00': '11:00',
    '12:00': '12:00',
    '13:00': '13:00',
    '14:00': '14:00',
    '15:00': '15:00',
    '16:00': '16:00',
    '17:00': '17:00'
  };

  useEffect(() => {
    calculateTotalCost();
  }, [formData.productType, formData.size, formData.decorationType, formData.deliveryMethod]);

  const calculateTotalCost = () => {
    let cost = 0;
    
    if (formData.productType && formData.size) {
      const basePrice = CAKE_PRICES[formData.productType][formData.size];
      const decorationMultiplier = CAKE_PRICES.decorationMultiplier[formData.decorationType];
      cost = basePrice * decorationMultiplier;
    }
    
    if (formData.deliveryMethod === 'delivery') {
      cost += CAKE_PRICES.delivery;
    }
    
    setTotalCost(cost);
  };

  const handleInputChange = (field: keyof CakeOrderFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear errors when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFlavorChange = (flavor: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      flavors: checked 
        ? [...prev.flavors, flavor]
        : prev.flavors.filter(f => f !== flavor)
    }));
  };

  const handleColorChange = (color: string, isAccent: boolean = false) => {
    if (isAccent) {
      setFormData(prev => ({
        ...prev,
        accentColors: prev.accentColors.includes(color)
          ? prev.accentColors.filter(c => c !== color)
          : [...prev.accentColors, color]
      }));
    } else {
      setFormData(prev => ({ ...prev, mainColor: color }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<Record<FormField, string>> = {};

    if (!formData.customerName.trim()) newErrors.customerName = 'Nazwa jest wymagana';
    if (!formData.customerPhone.trim()) newErrors.customerPhone = 'Telefon jest wymagany';
    if (!formData.customerEmail.trim()) newErrors.customerEmail = 'Email jest wymagany';
    if (!formData.deliveryDate) newErrors.deliveryDate = 'Data dostawy jest wymagana';
    if (!formData.cakeType.trim()) newErrors.cakeType = 'Typ tortu/placka jest wymagany';
    if (formData.servings < 1) newErrors.servings = 'Liczba porcji musi być większa od 0';
    if (!formData.consent) newErrors.consent = 'Zgoda jest wymagana';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const firstErrorField = Object.keys(errors)[0];
      if (firstErrorField && formRefs.current[firstErrorField]) {
        formRefs.current[firstErrorField]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        formRefs.current[firstErrorField]?.focus();
      }
      return;
    }

    console.log('Zamówienie tortu/placka:', formData);
    setSubmitted(true);
    
    // Save user data if requested
    if (formData.saveDetails) {
      const userData = {
        name: formData.customerName,
        phone: formData.customerPhone,
        email: formData.customerEmail,
      };
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    }

    // Reset form after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData(getInitialState());
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="card max-w-2xl mx-auto p-8 text-center animate-fadeInUp">
        <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-green-600 mb-4">Zamówienie Wysłane!</h3>
        <p className="text-slate-600 mb-6">
          Dziękujemy za zamówienie tortu/placka. Skontaktujemy się z Państwem w ciągu 24 godzin.
        </p>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-700">
            <strong>Szacowany koszt:</strong> {totalCost.toFixed(2)} zł
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card max-w-4xl mx-auto p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">
          🎂 Zamówienie Tortów i Placków
        </h2>
        <p className="text-slate-600">
          Wypełnij formularz, aby zamówić wyjątkowy tort lub placek na każdą okazję
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Typ produktu */}
        <fieldset className="fieldset-highlight">
          <legend>🍰 Typ Produktu</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(['tort', 'placek', 'ciasto'] as const).map((type) => (
              <label key={type} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="productType"
                  value={type}
                  checked={formData.productType === type}
                  onChange={(e) => handleInputChange('productType', e.target.value)}
                  className="form-radio"
                />
                <span className="ml-3 text-lg font-medium capitalize">{type}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Szczegóły podstawowe */}
        <fieldset>
          <legend>📏 Szczegóły Podstawowe</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">
                Typ {formData.productType}a
                <Tooltip text={`Wybierz okazję dla której przeznaczony jest ${formData.productType}`} />
              </label>
              <select
                value={formData.cakeType}
                onChange={(e) => handleInputChange('cakeType', e.target.value)}
                className="form-select"
                ref={(el) => formRefs.current.cakeType = el}
              >
                <option value="">Wybierz typ</option>
                {cakeTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
              {errors.cakeType && <p className="text-red-500 text-sm mt-1">{errors.cakeType}</p>}
            </div>

            <div>
              <label className="form-label">
                Rozmiar
                <Tooltip text="Wybierz rozmiar odpowiedni do liczby osób" />
              </label>
              <select
                value={formData.size}
                onChange={(e) => handleInputChange('size', e.target.value)}
                className="form-select"
              >
                <option value="maly">Mały (4-6 osób)</option>
                <option value="sredni">Średni (8-12 osób)</option>
                <option value="duzy">Duży (14-20 osób)</option>
                <option value="xl">XL (20+ osób)</option>
              </select>
            </div>

            <div>
              <label className="form-label">
                Dokładna liczba porcji
              </label>
              <input
                type="number"
                min="1"
                max="100"
                value={formData.servings}
                onChange={(e) => handleInputChange('servings', parseInt(e.target.value) || 0)}
                className="form-input"
              />
              {errors.servings && <p className="text-red-500 text-sm mt-1">{errors.servings}</p>}
            </div>
          </div>
        </fieldset>

        {/* Ciasto i masa */}
        <fieldset>
          <legend>🥧 Ciasto i Masa</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">Rodzaj ciasta</label>
              <select
                value={formData.doughType}
                onChange={(e) => handleInputChange('doughType', e.target.value)}
                className="form-select"
              >
                <option value="biszkopt">Biszkopt</option>
                <option value="kruche">Kruche</option>
                <option value="francuskie">Francuskie</option>
                <option value="drożdżowe">Drożdżowe</option>
                <option value="czekoladowe">Czekoladowe</option>
                <option value="migdałowe">Migdałowe</option>
                <option value="inne">Inne</option>
              </select>
              
              {formData.doughType === 'inne' && (
                <input
                  type="text"
                  placeholder="Opisz rodzaj ciasta"
                  value={formData.customDoughType}
                  onChange={(e) => handleInputChange('customDoughType', e.target.value)}
                  className="form-input mt-2"
                />
              )}
            </div>

            <div>
              <label className="form-label">Rodzaj masy/kremu</label>
              <select
                value={formData.fillingType}
                onChange={(e) => handleInputChange('fillingType', e.target.value)}
                className="form-select"
              >
                <option value="masło">Krem maślany</option>
                <option value="śmietanka">Krem śmietankowy</option>
                <option value="sernik">Masa sernikowa</option>
                <option value="czekolada">Krem czekoladowy</option>
                <option value="owoce">Krem owocowy</option>
                <option value="mascarpone">Mascarpone</option>
                <option value="karmel">Krem karmelowy</option>
                <option value="inne">Inne</option>
              </select>
              
              {formData.fillingType === 'inne' && (
                <input
                  type="text"
                  placeholder="Opisz rodzaj masy"
                  value={formData.customFilling}
                  onChange={(e) => handleInputChange('customFilling', e.target.value)}
                  className="form-input mt-2"
                />
              )}
            </div>
          </div>
        </fieldset>

        {/* Smaki */}
        <fieldset>
          <legend>🍓 Smaki</legend>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {availableFlavors.map(flavor => (
              <label key={flavor} className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.flavors.includes(flavor)}
                  onChange={(e) => handleFlavorChange(flavor, e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2 text-sm">{flavor}</span>
              </label>
            ))}
          </div>
          
          <div className="mt-4">
            <input
              type="text"
              placeholder="Inny smak (opcjonalnie)"
              value={formData.customFlavor}
              onChange={(e) => handleInputChange('customFlavor', e.target.value)}
              className="form-input"
            />
          </div>
        </fieldset>

        {/* Kolory */}
        <fieldset>
          <legend>🎨 Kolory</legend>
          
          <div className="space-y-4">
            <div>
              <label className="form-label">Kolor główny</label>
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
                {availableColors.map(color => (
                  <label key={color} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="mainColor"
                      value={color}
                      checked={formData.mainColor === color}
                      onChange={(e) => handleInputChange('mainColor', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-1 text-xs">{color}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">Kolory akcentów (można wybrać kilka)</label>
              <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
                {availableColors.map(color => (
                  <label key={color} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.accentColors.includes(color)}
                      onChange={(e) => handleColorChange(color, true)}
                      className="form-checkbox"
                    />
                    <span className="ml-1 text-xs">{color}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </fieldset>

        {/* Dekoracje */}
        <fieldset>
          <legend>✨ Dekoracje</legend>
          
          <div className="space-y-6">
            <div>
              <label className="form-label">
                Poziom dekoracji
                <Tooltip text="Wpływa na cenę końcową" />
              </label>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {(['prosta', 'średnia', 'bogata', 'ekskluzywna'] as const).map((type) => (
                  <label key={type} className="relative cursor-pointer border rounded-lg p-4 hover:bg-blue-50 transition-colors">
                    <input
                      type="radio"
                      name="decorationType"
                      value={type}
                      checked={formData.decorationType === type}
                      onChange={(e) => handleInputChange('decorationType', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-3 font-medium capitalize">{type}</span>
                    <div className="text-xs text-slate-500 mt-1">
                      {type === 'prosta' && 'Podstawowe wykończenie'}
                      {type === 'średnia' && 'Umiarkowane zdobienia'}
                      {type === 'bogata' && 'Bogate dekoracje'}
                      {type === 'ekskluzywna' && 'Luksusowe wykończenie'}
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">Opis dekoracji</label>
              <textarea
                value={formData.decorationDetails}
                onChange={(e) => handleInputChange('decorationDetails', e.target.value)}
                className="form-textarea"
                rows={3}
                placeholder="Opisz dokładnie jak ma wyglądać dekoracja..."
              />
            </div>

            {/* Świeczki */}
            <div className="flex items-center space-x-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasCandles}
                  onChange={(e) => handleInputChange('hasCandles', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Świeczki</span>
              </label>
              
              {formData.hasCandles && (
                <input
                  type="number"
                  min="1"
                  max="100"
                  value={formData.candleCount}
                  onChange={(e) => handleInputChange('candleCount', parseInt(e.target.value) || 0)}
                  className="form-input w-20"
                  placeholder="Ile?"
                />
              )}
            </div>

            {/* Napis */}
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasWriting}
                  onChange={(e) => handleInputChange('hasWriting', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Napis na torcie</span>
              </label>
              
              {formData.hasWriting && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Treść napisu"
                    value={formData.writingText}
                    onChange={(e) => handleInputChange('writingText', e.target.value)}
                    className="form-input"
                  />
                  <input
                    type="text"
                    placeholder="Kolor napisu"
                    value={formData.writingColor}
                    onChange={(e) => handleInputChange('writingColor', e.target.value)}
                    className="form-input"
                  />
                </div>
              )}
            </div>

            {/* Figurki */}
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasFigurines}
                  onChange={(e) => handleInputChange('hasFigurines', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Figurki dekoracyjne</span>
              </label>
              
              {formData.hasFigurines && (
                <textarea
                  placeholder="Opisz jakie figurki (np. para młoda, postaci z bajek, zwierzątka)"
                  value={formData.figurineDetails}
                  onChange={(e) => handleInputChange('figurineDetails', e.target.value)}
                  className="form-textarea"
                  rows={2}
                />
              )}
            </div>

            {/* Kwiaty */}
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasFlowers}
                  onChange={(e) => handleInputChange('hasFlowers', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Kwiaty jadalne</span>
              </label>
              
              {formData.hasFlowers && (
                <input
                  type="text"
                  placeholder="Rodzaj kwiatów (np. róże, fiolki, lawenda)"
                  value={formData.flowerType}
                  onChange={(e) => handleInputChange('flowerType', e.target.value)}
                  className="form-input"
                />
              )}
            </div>

            {/* Zdjęcie */}
            <div className="space-y-3">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.hasPhoto}
                  onChange={(e) => handleInputChange('hasPhoto', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Zdjęcie jadalne</span>
              </label>
              
              {formData.hasPhoto && (
                <textarea
                  placeholder="Opisz jakie zdjęcie ma być umieszczone na torcie"
                  value={formData.photoDescription}
                  onChange={(e) => handleInputChange('photoDescription', e.target.value)}
                  className="form-textarea"
                  rows={2}
                />
              )}
            </div>
          </div>
        </fieldset>

        {/* Preferencje dietetyczne */}
        <fieldset>
          <legend>🥗 Preferencje Dietetyczne</legend>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isGlutenFree}
                onChange={(e) => handleInputChange('isGlutenFree', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-2">Bezglutenowe</span>
            </label>
            
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isVegan}
                onChange={(e) => handleInputChange('isVegan', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-2">Wegańskie</span>
            </label>
            
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isLactoseFree}
                onChange={(e) => handleInputChange('isLactoseFree', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-2">Bez laktozy</span>
            </label>
            
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isSugarFree}
                onChange={(e) => handleInputChange('isSugarFree', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-2">Bez cukru</span>
            </label>
          </div>
          
          <div className="mt-4">
            <label className="form-label">Inne wymagania dietetyczne</label>
            <textarea
              value={formData.otherDietaryNeeds}
              onChange={(e) => handleInputChange('otherDietaryNeeds', e.target.value)}
              className="form-textarea"
              rows={2}
              placeholder="Opisz inne wymagania dietetyczne..."
            />
          </div>
        </fieldset>

        {/* Budżet i inspiracje */}
        <fieldset>
          <legend>💰 Budżet i Inspiracje</legend>
          
          <div className="space-y-6">
            <div>
              <label className="form-label">Planowany budżet</label>
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                {(['do-100', '100-200', '200-300', '300-500', 'powyzej-500'] as const).map((range) => (
                  <label key={range} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="budgetRange"
                      value={range}
                      checked={formData.budgetRange === range}
                      onChange={(e) => handleInputChange('budgetRange', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-2 text-sm">
                      {range === 'do-100' && 'do 100 zł'}
                      {range === '100-200' && '100-200 zł'}
                      {range === '200-300' && '200-300 zł'}
                      {range === '300-500' && '300-500 zł'}
                      {range === 'powyzej-500' && 'powyżej 500 zł'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">Inspiracje i dodatkowe informacje</label>
              <textarea
                value={formData.inspiration}
                onChange={(e) => handleInputChange('inspiration', e.target.value)}
                className="form-textarea"
                rows={4}
                placeholder="Opisz swoje inspiracje, dołącz linki do zdjęć, lub napisz dodatkowe informacje..."
              />
            </div>

            <div>
              <label className="form-label">Zdjęcie inspiracji</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleInputChange('referenceImage', e.target.files?.[0])}
                className="form-input"
              />
              <p className="text-xs text-slate-500 mt-1">Opcjonalnie: dołącz zdjęcie jako inspirację</p>
            </div>
          </div>
        </fieldset>

        {/* Dostawa */}
        <fieldset>
          <legend>🚚 Dostawa</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">Data potrzebna</label>
              <input
                type="date"
                value={formData.deliveryDate}
                onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                className="form-input"
                min={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                ref={(el) => formRefs.current.deliveryDate = el}
              />
              {errors.deliveryDate && <p className="text-red-500 text-sm mt-1">{errors.deliveryDate}</p>}
              <p className="text-xs text-slate-500 mt-1">Minimum 3 dni wcześniej</p>
            </div>

            <div>
              <label className="form-label">Sposób odbioru</label>
              <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="pickup"
                    checked={formData.deliveryMethod === 'pickup'}
                    onChange={(e) => handleInputChange('deliveryMethod', e.target.value)}
                    className="form-radio"
                  />
                  <span className="ml-2">Odbiór osobisty (GRATIS)</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="deliveryMethod"
                    value="delivery"
                    checked={formData.deliveryMethod === 'delivery'}
                    onChange={(e) => handleInputChange('deliveryMethod', e.target.value)}
                    className="form-radio"
                  />
                  <span className="ml-2">Dostawa (+{CAKE_PRICES.delivery} zł)</span>
                </label>
              </div>
            </div>

            {formData.deliveryMethod === 'delivery' && (
              <div className="md:col-span-2">
                <label className="form-label">Adres dostawy</label>
                <textarea
                  value={formData.deliveryAddress}
                  onChange={(e) => handleInputChange('deliveryAddress', e.target.value)}
                  className="form-textarea"
                  rows={2}
                  placeholder="Podaj pełny adres dostawy"
                />
              </div>
            )}

            <div>
              <label className="form-label">Preferowana godzina</label>
              <select
                value={formData.deliveryTime}
                onChange={(e) => handleInputChange('deliveryTime', e.target.value)}
                className="form-select"
              >
                {Object.entries(timeOptions).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Okazja</label>
              <input
                type="text"
                value={formData.occasion}
                onChange={(e) => handleInputChange('occasion', e.target.value)}
                className="form-input"
                placeholder="np. urodziny Ani, rocznica ślubu"
              />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="form-label">Uwagi specjalne</label>
              <textarea
                value={formData.specialNotes}
                onChange={(e) => handleInputChange('specialNotes', e.target.value)}
                className="form-textarea"
                rows={3}
                placeholder="Dodatkowe informacje, specjalne życzenia..."
              />
            </div>

            <div>
              <label className="form-label">Alergie i nietolerancje</label>
              <textarea
                value={formData.allergies}
                onChange={(e) => handleInputChange('allergies', e.target.value)}
                className="form-textarea"
                rows={2}
                placeholder="Wymień wszystkie alergie i nietolerancje"
              />
            </div>
          </div>
        </fieldset>

        {/* Dane klienta */}
        <fieldset>
          <legend>👤 Dane Kontaktowe</legend>
          
          {prefilledData && (
            <div className="prefill-notification">
              <span>Używamy zapisanych danych dla: <strong>{prefilledData.name}</strong></span>
              <button type="button" onClick={() => setPrefilledData(null)}>
                Wyczyść
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">Imię i nazwisko</label>
              <input
                type="text"
                value={formData.customerName}
                onChange={(e) => handleInputChange('customerName', e.target.value)}
                className="form-input"
                placeholder="Jan Kowalski"
                ref={(el) => formRefs.current.customerName = el}
              />
              {errors.customerName && <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>}
            </div>

            <div>
              <label className="form-label">Telefon</label>
              <input
                type="tel"
                value={formData.customerPhone}
                onChange={(e) => handleInputChange('customerPhone', e.target.value)}
                className="form-input"
                placeholder="+48 123 456 789"
                ref={(el) => formRefs.current.customerPhone = el}
              />
              {errors.customerPhone && <p className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>}
            </div>

            <div className="md:col-span-2">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={formData.customerEmail}
                onChange={(e) => handleInputChange('customerEmail', e.target.value)}
                className="form-input"
                placeholder="jan@example.com"
                ref={(el) => formRefs.current.customerEmail = el}
              />
              {errors.customerEmail && <p className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>}
            </div>
          </div>
        </fieldset>

        {/* Faktura */}
        <fieldset>
          <legend>🧾 Faktura (opcjonalnie)</legend>
          
          <div className="space-y-4">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.wantsInvoice}
                onChange={(e) => handleInputChange('wantsInvoice', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-2">Chcę otrzymać fakturę VAT</span>
            </label>

            {formData.wantsInvoice && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Nazwa firmy</label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange('companyName', e.target.value)}
                    className="form-input"
                    placeholder="Nazwa firmy"
                  />
                </div>

                <div>
                  <label className="form-label">NIP</label>
                  <input
                    type="text"
                    value={formData.vatId}
                    onChange={(e) => handleInputChange('vatId', e.target.value)}
                    className="form-input"
                    placeholder="123-456-78-90"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="form-label">Adres firmy</label>
                  <textarea
                    value={formData.companyAddress}
                    onChange={(e) => handleInputChange('companyAddress', e.target.value)}
                    className="form-textarea"
                    rows={2}
                    placeholder="Pełny adres firmy"
                  />
                </div>
              </div>
            )}
          </div>
        </fieldset>

        {/* Podsumowanie */}
        <div className="total-cost-box">
          <h3 className="text-xl font-bold mb-4">📊 Podsumowanie Zamówienia</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Typ produktu:</span>
              <span className="font-medium capitalize">{formData.productType}</span>
            </div>
            <div className="flex justify-between">
              <span>Rozmiar:</span>
              <span className="font-medium">{formData.size} ({formData.servings} porcji)</span>
            </div>
            <div className="flex justify-between">
              <span>Poziom dekoracji:</span>
              <span className="font-medium">{formData.decorationType}</span>
            </div>
            <div className="flex justify-between">
              <span>Dostawa:</span>
              <span className="font-medium">
                {formData.deliveryMethod === 'pickup' ? 'Odbiór osobisty' : `Dostawa (+${CAKE_PRICES.delivery} zł)`}
              </span>
            </div>
            <hr className="my-3" />
            <div className="flex justify-between text-lg font-bold">
              <span>Szacowany koszt:</span>
              <span className="text-green-600">{totalCost.toFixed(2)} zł</span>
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-4">
            *Cena orientacyjna. Dokładna cena zostanie ustalona po konsultacji.
          </p>
        </div>

        {/* Zgody */}
        <fieldset>
          <legend>✅ Zgody</legend>
          
          <div className="space-y-4">
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                checked={formData.consent}
                onChange={(e) => handleInputChange('consent', e.target.checked)}
                className="form-checkbox mt-1"
                ref={(el) => formRefs.current.consent = el}
              />
              <span className="ml-3 text-sm">
                Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji zamówienia 
                oraz kontaktu w sprawie szczegółów zamówienia. *
              </span>
            </label>
            {errors.consent && <p className="text-red-500 text-sm">{errors.consent}</p>}

            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.saveDetails}
                onChange={(e) => handleInputChange('saveDetails', e.target.checked)}
                className="form-checkbox"
              />
              <span className="ml-3 text-sm">
                Zapisz moje dane kontaktowe do przyszłych zamówień
              </span>
            </label>
          </div>
        </fieldset>

        {/* Przycisk wysyłania */}
        <div className="flex justify-center pt-6">
          <button
            type="submit"
            className="btn-primary text-lg px-12 py-4"
          >
            🎂 Wyślij Zamówienie Tortu/Placka
          </button>
        </div>
      </form>
    </div>
  );
};

export default CakeOrderForm;