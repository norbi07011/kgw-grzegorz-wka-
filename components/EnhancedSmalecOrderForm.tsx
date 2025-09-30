import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SmalecOrderFormData } from '../types';
import Tooltip from './Tooltip';

// Rozszerzamy typy dla smalcu
interface ExtendedSmalecOrderFormData extends SmalecOrderFormData {
  smalecType: 'tradycyjny' | 'z-skwarkami' | 'z-cebulka' | 'z-zielem' | 'mixes';
  selectedMixes: string[];
  packaging: 'sloiczek-250g' | 'sloiczek-500g' | 'pojemnik-1kg' | 'duzy-pojemnik-2kg';
  quantity: number;
  spiceLevel: 'łagodny' | 'średni' | 'ostry';
  additionalIngredients: string[];
  customIngredients: string;
  consistencyPreference: 'kremowy' | 'z-kawałkami' | 'gruby';
  storageMethod: 'chłodnica' | 'mrozarka' | 'temperatura-pokojowa';
  preferredFat: 'świński' | 'gęsi' | 'kaczka' | 'mieszany';
  organicPreference: boolean;
  preparationNotes: string;
}

const ENHANCED_PRICES = {
  smalecTypes: {
    'tradycyjny': 12.00,
    'z-skwarkami': 15.00,
    'z-cebulka': 14.00,
    'z-zielem': 16.00,
    'mixes': 18.00
  },
  packagingSizes: {
    'sloiczek-250g': 1.0,
    'sloiczek-500g': 1.8,
    'pojemnik-1kg': 3.2,
    'duzy-pojemnik-2kg': 6.0
  },
  additives: {
    'premium': 2.00,
    'organic': 3.00,
    'spices': 1.50
  },
  delivery: 15.00,
};

const USER_DATA_KEY = 'kgw-user-data-smalec';

type FormField = keyof ExtendedSmalecOrderFormData | 'minQuantity';

const getInitialState = (): ExtendedSmalecOrderFormData => ({
  smalec: 1,
  smalecType: 'tradycyjny',
  selectedMixes: [],
  packaging: 'sloiczek-500g',
  quantity: 1,
  spiceLevel: 'łagodny',
  additionalIngredients: [],
  customIngredients: '',
  consistencyPreference: 'kremowy',
  storageMethod: 'chłodnica',
  preferredFat: 'świński',
  organicPreference: false,
  preparationNotes: '',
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

const SmalecOrderForm: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState<ExtendedSmalecOrderFormData>(getInitialState());
  const [totalCost, setTotalCost] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefilledData, setPrefilledData] = useState<{name: string} | null>(null);
  const formRefs = useRef<Record<string, HTMLElement | null>>({});

  // Dostępne opcje
  const availableMixes = [
    'skwarki + cebulka', 'zioła + czosnek', 'papryka + majeranek', 
    'kminek + pieprz', 'tymianek + rozmaryn', 'bazylia + oregano'
  ];

  const additionalIngredients = [
    'czosnek', 'cebula', 'pietruszka', 'koper', 'majeranek', 'kminek',
    'papryka słodka', 'papryka ostra', 'pieprz czarny', 'liść laurowy',
    'tymianek', 'rozmaryn', 'szałwia', 'marynowane ogórki', 'kapusta kwaszona'
  ];

  const timeOptions = {
    '08:00': '8:00', '09:00': '9:00', '10:00': '10:00', '11:00': '11:00',
    '12:00': '12:00', '13:00': '13:00', '14:00': '14:00', '15:00': '15:00',
    '16:00': '16:00', '17:00': '17:00'
  };

  useEffect(() => {
    calculateTotalCost();
  }, [formData.smalecType, formData.packaging, formData.quantity, formData.organicPreference, formData.deliveryMethod, formData.additionalIngredients]);

  const calculateTotalCost = () => {
    let cost = 0;
    
    const basePrice = ENHANCED_PRICES.smalecTypes[formData.smalecType];
    const packagingMultiplier = ENHANCED_PRICES.packagingSizes[formData.packaging];
    
    cost = basePrice * packagingMultiplier * formData.quantity;
    
    if (formData.organicPreference) {
      cost += ENHANCED_PRICES.additives.organic * formData.quantity;
    }
    
    if (formData.additionalIngredients.length > 2) {
      cost += ENHANCED_PRICES.additives.spices * formData.quantity;
    }
    
    if (formData.deliveryMethod === 'delivery') {
      cost += ENHANCED_PRICES.delivery;
    }
    
    setTotalCost(cost);
  };

  const handleInputChange = (field: keyof ExtendedSmalecOrderFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleMixChange = (mix: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      selectedMixes: checked 
        ? [...prev.selectedMixes, mix]
        : prev.selectedMixes.filter(m => m !== mix)
    }));
  };

  const handleIngredientChange = (ingredient: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      additionalIngredients: checked 
        ? [...prev.additionalIngredients, ingredient]
        : prev.additionalIngredients.filter(i => i !== ingredient)
    }));
  };

  const validateForm = () => {
    const newErrors: Partial<Record<FormField, string>> = {};

    if (!formData.customerName.trim()) newErrors.customerName = 'Nazwa jest wymagana';
    if (!formData.customerPhone.trim()) newErrors.customerPhone = 'Telefon jest wymagany';
    if (!formData.customerEmail.trim()) newErrors.customerEmail = 'Email jest wymagany';
    if (!formData.deliveryDate) newErrors.deliveryDate = 'Data dostawy jest wymagana';
    if (formData.quantity < 1) newErrors.quantity = 'Ilość musi być większa od 0';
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

    console.log('Zamówienie smalcu:', formData);
    setSubmitted(true);
    
    if (formData.saveDetails) {
      const userData = {
        name: formData.customerName,
        phone: formData.customerPhone,
        email: formData.customerEmail,
      };
      localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
    }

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
          Dziękujemy za zamówienie smalcu. Skontaktujemy się z Państwem w ciągu 24 godzin.
        </p>
        <div className="bg-green-50 p-4 rounded-lg">
          <p className="text-sm text-green-700">
            <strong>Koszt całkowity:</strong> {totalCost.toFixed(2)} zł
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="card max-w-4xl mx-auto p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold gradient-text mb-4">
          🥓 Zamówienie Swojskiego Smalcu
        </h2>
        <p className="text-slate-600">
          Zamów wysokiej jakości smalec przygotowywany według tradycyjnych receptur
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Typ smalcu */}
        <fieldset className="fieldset-highlight">
          <legend>🥓 Rodzaj Smalcu</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(['tradycyjny', 'z-skwarkami', 'z-cebulka', 'z-zielem', 'mixes'] as const).map((type) => (
              <label key={type} className="relative cursor-pointer border rounded-lg p-4 hover:bg-blue-50 transition-colors">
                <input
                  type="radio"
                  name="smalecType"
                  value={type}
                  checked={formData.smalecType === type}
                  onChange={(e) => handleInputChange('smalecType', e.target.value)}
                  className="form-radio"
                />
                <div className="ml-3">
                  <span className="font-medium">
                    {type === 'tradycyjny' && 'Tradycyjny'}
                    {type === 'z-skwarkami' && 'Ze skwarkami'}
                    {type === 'z-cebulka' && 'Z cebulką'}
                    {type === 'z-zielem' && 'Z zieleniną'}
                    {type === 'mixes' && 'Miks smaków'}
                  </span>
                  <div className="text-sm text-slate-500 mt-1">
                    {type === 'tradycyjny' && 'Klasyczny smalec bez dodatków'}
                    {type === 'z-skwarkami' && 'Z chrupiącymi skwarkami'}
                    {type === 'z-cebulka' && 'Z karmelizowaną cebulką'}
                    {type === 'z-zielem' && 'Z ziołami i przyprawami'}
                    {type === 'mixes' && 'Własny wybór dodatków'}
                  </div>
                  <div className="text-xs text-green-600 font-semibold mt-1">
                    od {ENHANCED_PRICES.smalecTypes[type]} zł
                  </div>
                </div>
              </label>
            ))}
          </div>

          {formData.smalecType === 'mixes' && (
            <div className="mt-6">
              <label className="form-label">Wybierz kombinacje smaków:</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {availableMixes.map(mix => (
                  <label key={mix} className="flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.selectedMixes.includes(mix)}
                      onChange={(e) => handleMixChange(mix, e.target.checked)}
                      className="form-checkbox"
                    />
                    <span className="ml-2 text-sm">{mix}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </fieldset>

        {/* Opakowanie i ilość */}
        <fieldset>
          <legend>📦 Opakowanie i Ilość</legend>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="form-label">
                Rozmiar opakowania
                <Tooltip text="Wybierz odpowiedni rozmiar dla Twoich potrzeb" />
              </label>
              <select
                value={formData.packaging}
                onChange={(e) => handleInputChange('packaging', e.target.value)}
                className="form-select"
              >
                <option value="sloiczek-250g">Słoiczek 250g</option>
                <option value="sloiczek-500g">Słoiczek 500g (najpopularniejszy)</option>
                <option value="pojemnik-1kg">Pojemnik 1kg</option>
                <option value="duzy-pojemnik-2kg">Duży pojemnik 2kg</option>
              </select>
            </div>

            <div>
              <label className="form-label">Liczba opakowań</label>
              <input
                type="number"
                min="1"
                max="50"
                value={formData.quantity}
                onChange={(e) => handleInputChange('quantity', parseInt(e.target.value) || 1)}
                className="form-input"
                ref={(el) => formRefs.current.quantity = el}
              />
              {errors.quantity && <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>}
            </div>
          </div>
        </fieldset>

        {/* Dostawa i dane klienta - uproszczone */}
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
                min={new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                ref={(el) => formRefs.current.deliveryDate = el}
              />
              {errors.deliveryDate && <p className="text-red-500 text-sm mt-1">{errors.deliveryDate}</p>}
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
                  <span className="ml-2">Dostawa (+{ENHANCED_PRICES.delivery} zł)</span>
                </label>
              </div>
            </div>
          </div>
        </fieldset>

        {/* Dane kontaktowe */}
        <fieldset>
          <legend>👤 Dane Kontaktowe</legend>
          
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

        {/* Podsumowanie */}
        <div className="total-cost-box">
          <h3 className="text-xl font-bold mb-4">📊 Podsumowanie Zamówienia</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Typ smalcu:</span>
              <span className="font-medium">{formData.smalecType}</span>
            </div>
            <div className="flex justify-between">
              <span>Opakowanie:</span>
              <span className="font-medium">{formData.packaging} x {formData.quantity}</span>
            </div>
            <div className="flex justify-between">
              <span>Dostawa:</span>
              <span className="font-medium">
                {formData.deliveryMethod === 'pickup' ? 'Odbiór osobisty' : `Dostawa (+${ENHANCED_PRICES.delivery} zł)`}
              </span>
            </div>
            <hr className="my-3" />
            <div className="flex justify-between text-lg font-bold">
              <span>Koszt całkowity:</span>
              <span className="text-green-600">{totalCost.toFixed(2)} zł</span>
            </div>
          </div>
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
                Wyrażam zgodę na przetwarzanie moich danych osobowych w celu realizacji zamówienia. *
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
            🥓 Wyślij Zamówienie Smalcu
          </button>
        </div>
      </form>
    </div>
  );
};

export default SmalecOrderForm;