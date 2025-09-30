import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { SmalecOrderFormData } from '../types';
import Tooltip from './Tooltip';

// Rozszerzamy typy dla smalcu
interface ExtendedSmalecOrderFormData extends SmalecOrderFormData {
  smalecType: 'tradycyjny' | 'z-skwarkami' | 'z-cebulka' | 'z-zielem' | 'mixes';
  selectedMixes: string[];
  packaging: 'sloiczek-250g' | 'sloiczek-500g' | 'pojemnik-1kg' | 'duzy-pojemnik-2kg';
  quantity: number; // liczba opakowań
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
  smalec: 1, // backwards compatibility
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
    
    // Podstawowa cena za typ smalcu
    const basePrice = ENHANCED_PRICES.smalecTypes[formData.smalecType];
    
    // Mnożnik za rozmiar opakowania
    const packagingMultiplier = ENHANCED_PRICES.packagingSizes[formData.packaging];
    
    // Koszt podstawowy
    cost = basePrice * packagingMultiplier * formData.quantity;
    
    // Dodatki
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
    
    // Clear errors when user starts typing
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

        {/* Preferencje smakowe */}
        <fieldset>
          <legend>🌶️ Preferencje Smakowe</legend>
          
          <div className="space-y-6">
            <div>
              <label className="form-label">Poziom ostrości</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(['łagodny', 'średni', 'ostry'] as const).map((level) => (
                  <label key={level} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="spiceLevel"
                      value={level}
                      checked={formData.spiceLevel === level}
                      onChange={(e) => handleInputChange('spiceLevel', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-2 capitalize">{level}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">Konsystencja</label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(['kremowy', 'z-kawałkami', 'gruby'] as const).map((texture) => (
                  <label key={texture} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="consistencyPreference"
                      value={texture}
                      checked={formData.consistencyPreference === texture}
                      onChange={(e) => handleInputChange('consistencyPreference', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-2">{texture}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="form-label">Preferowany rodzaj tłuszczu</label>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {(['świński', 'gęsi', 'kaczka', 'mieszany'] as const).map((fat) => (
                  <label key={fat} className="flex items-center cursor-pointer">
                    <input
                      type="radio"
                      name="preferredFat"
                      value={fat}
                      checked={formData.preferredFat === fat}
                      onChange={(e) => handleInputChange('preferredFat', e.target.value)}
                      className="form-radio"
                    />
                    <span className="ml-2">{fat}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </fieldset>

        {/* Dodatkowe składniki */}
        <fieldset>
          <legend>🧄 Dodatkowe Składniki</legend>
          
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {additionalIngredients.map(ingredient => (
                <label key={ingredient} className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.additionalIngredients.includes(ingredient)}
                    onChange={(e) => handleIngredientChange(ingredient, e.target.checked)}
                    className="form-checkbox"
                  />
                  <span className="ml-2 text-sm">{ingredient}</span>
                </label>
              ))}
            </div>
            
            <div>
              <label className="form-label">Własne składniki</label>
              <input
                type="text"
                placeholder="Wymień inne składniki, które chcesz dodać"
                value={formData.customIngredients}
                onChange={(e) => handleInputChange('customIngredients', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="flex items-center space-x-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.organicPreference}
                  onChange={(e) => handleInputChange('organicPreference', e.target.checked)}
                  className="form-checkbox"
                />
                <span className="ml-2">Składniki z upraw ekologicznych (+{ENHANCED_PRICES.additives.organic} zł za opakowanie)</span>
              </label>
            </div>
          </div>
        </fieldset>

        {/* Przechowywanie */}
        <fieldset>
          <legend>❄️ Preferencje Przechowywania</legend>
          
          <div>
            <label className="form-label">Preferowana metoda przechowywania</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {(['chłodnica', 'mrozarka', 'temperatura-pokojowa'] as const).map((method) => (
                <label key={method} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="storageMethod"
                    value={method}
                    checked={formData.storageMethod === method}
                    onChange={(e) => handleInputChange('storageMethod', e.target.value)}
                    className="form-radio"
                  />
                  <span className="ml-2">
                    {method === 'chłodnica' && 'Chłodnica (2-4°C)'}
                    {method === 'mrozarka' && 'Mroźnik (-18°C)'}
                    {method === 'temperatura-pokojowa' && 'Temperatura pokojowa'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <label className="form-label">Uwagi dotyczące przygotowania</label>
            <textarea
              value={formData.preparationNotes}
              onChange={(e) => handleInputChange('preparationNotes', e.target.value)}
              className="form-textarea"
              rows={3}
              placeholder="Dodatkowe uwagi dotyczące przygotowania, szczególne życzenia..."
            />
          </div>
        </fieldset>
      if (!formData.customerName.trim()) newErrors.customerName = T_FORM.errors.required;
      
      if (!formData.customerPhone.trim()) {
          newErrors.customerPhone = T_FORM.errors.required;
      } else if (!phoneRegex.test(formData.customerPhone)) {
          newErrors.customerPhone = T_FORM.errors.phone;
      }
      
       if (!formData.customerEmail.trim()) {
          newErrors.customerEmail = T_FORM.errors.required;
      } else if (!/\S+@\S+\.\S+/.test(formData.customerEmail)) {
          newErrors.customerEmail = T_FORM.errors.email;
      }
      if (!formData.consent) newErrors.consent = T_FORM.errors.consent;
      
      if (formData.wantsInvoice) {
          if (!formData.companyName.trim()) newErrors.companyName = T_FORM.errors.required;
          if (!formData.vatId.trim()) {
              newErrors.vatId = T_FORM.errors.required;
          } else if (!vatIdRegex.test(formData.vatId.replace(/[\s-]/g, ''))) {
              newErrors.vatId = T_FORM.errors.vatId;
          }
          if (!formData.companyAddress.trim()) newErrors.companyAddress = T_FORM.errors.required;
      }
      return newErrors;
  }

  const formatMessage = (): string => {
    let msg = `NOWE ZAMÓWIENIE - SMALEC\n\n`;
    msg += `--- ZAMÓWIENIE ---\n`;
    if (formData.smalec > 0) msg += `Smalec (250g): ${formData.smalec} słoik(ów)\n`;
    msg += `\n--- DOSTAWA ---\n`;
    msg += `Data: ${formData.deliveryDate}\n`;
    msg += `Sposób: ${formData.deliveryMethod === 'pickup' ? T_FORM.pickup : T_FORM.delivery}\n`;
    if (formData.deliveryMethod === 'delivery') {
        msg += `Adres: ${formData.deliveryAddress}\n`;
        msg += `Godziny: ${formData.deliveryTime}\n`;
    }
    msg += `\n--- DANE KLIENTA ---\n`;
    msg += `Imię i nazwisko: ${formData.customerName}\n`;
    msg += `Telefon: ${formData.customerPhone}\n`;
    msg += `Email: ${formData.customerEmail}\n`;

    if (formData.occasion || formData.specialNotes || formData.allergies) {
      msg += `\n--- DODATKOWE INFORMACJE ---\n`;
      if (formData.occasion) msg += `Okazja: ${formData.occasion}\n`;
      if (formData.specialNotes) msg += `Uwagi: ${formData.specialNotes}\n`;
      if (formData.allergies) msg += `Alergie: ${formData.allergies}\n`;
    }

    if (formData.wantsInvoice) {
        msg += `\n--- FAKTURA VAT ---\n`;
        msg += `Nazwa firmy: ${formData.companyName}\n`;
        msg += `NIP: ${formData.vatId}\n`;
        msg += `Adres firmy: ${formData.companyAddress}\n`;
    }
    
    msg += `\n--------------------\n`;
    msg += `CAŁKOWITY KOSZT: ${totalCost.toFixed(2)} zł\n`;

    return msg;
  }

  const handleSubmission = (method: 'whatsapp' | 'email') => {
      const validationErrors = validate();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length === 0) {
          if (formData.saveDetails) {
            const userData = {
                name: formData.customerName,
                email: formData.customerEmail,
                phone: formData.customerPhone,
            };
            try {
                localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
            } catch(e) {
                console.error("Failed to save user data", e);
            }
          }
          const message = formatMessage();
          if (method === 'whatsapp') {
              const whatsappUrl = `https://wa.me/${t.contact.phone.replace(/\s/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
              window.open(whatsappUrl, '_blank');
          } else {
              const emailUrl = `mailto:${t.contact.email}?subject=${encodeURIComponent(`Zamówienie na smalec - ${formData.customerName}`)}&body=${encodeURIComponent(message)}`;
              window.location.href = emailUrl;
          }
          setSubmitted(true);
      } else {
          const firstErrorKey = Object.keys(validationErrors)[0] as FormField;
          formRefs.current[firstErrorKey]?.focus();
      }
  }


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    
    setErrors(prev => ({...prev, [name as FormField]: undefined}));

    if (name === 'smalec') {
        setErrors(prev => ({...prev, minQuantity: undefined, smalec: undefined }));
    }

    setFormData(prev => ({
      ...prev,
      [name]: isCheckbox ? (e.target as HTMLInputElement).checked : (type === 'number' ? parseInt(value) || 0 : value),
    }));
  };

  if (submitted) {
      return (
          <div className="card p-12 text-center" role="alert">
              <h2 className="text-2xl font-bold">{T_FORM.successMessage}</h2>
          </div>
      )
  }

  return (
    <div className="card p-8 md:p-12">
      <h2 className="text-3xl font-bold text-center mb-2">{smalecT.title}</h2>
      
      <div className="mb-8 text-center info-box">
          <h3 className="text-xl font-semibold mb-2">{smalecT.pricingTitle}</h3>
          <p>{smalecT.prices.smalec}</p>
          <p>{smalecT.prices.delivery}</p>
      </div>

      {prefilledData && (
        <div className="prefill-notification">
            <span>{t.common.prefillNotification.replace('{name}', prefilledData.name)}</span>
            <button onClick={handleClearPrefill}>{t.common.clearButton}</button>
        </div>
      )}

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8" noValidate>
        <fieldset>
          <legend>{smalecT.yourOrderSection}</legend>
          <div className="max-w-xs mx-auto">
            <label htmlFor="smalec" className="form-label">
              <span>{smalecT.smalecLabel}</span>
              <Tooltip text={smalecT.tooltips.quantity} />
            </label>
            <input type="number" id="smalec" name="smalec" min="0" step="1" value={formData.smalec} onChange={handleChange} className="form-input" ref={el => formRefs.current.smalec = el} aria-invalid={!!errors.smalec || !!errors.minQuantity} />
          </div>
           {errors.minQuantity && <p id="minQuantity-error" role="alert" className="text-red-500 text-sm mt-2 text-center">{errors.minQuantity}</p>}
        </fieldset>
        
        <fieldset>
            <legend>{T_FORM.deliverySection}</legend>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                 <div>
                    <label htmlFor="deliveryDateSmalec" className="form-label">
                      <span>{T_FORM.deliveryDateLabel}</span>
                      <Tooltip text={T_FORM.tooltips.deliveryDate} />
                    </label>
                    <input type="date" id="deliveryDateSmalec" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} className="form-input" required aria-required="true" ref={el => formRefs.current.deliveryDate = el} aria-invalid={!!errors.deliveryDate} aria-describedby="deliveryDateSmalec-error" />
                    {errors.deliveryDate && <p id="deliveryDateSmalec-error" role="alert" className="text-red-500 text-sm mt-1">{errors.deliveryDate}</p>}
                 </div>
                 <div>
                    <label className="form-label"><span>{T_FORM.deliveryMethodLabel}</span></label>
                    <div className="flex flex-col sm:flex-row gap-x-6 gap-y-2 mt-2">
                        <label className="flex items-center"><input type="radio" name="deliveryMethod" value="pickup" checked={formData.deliveryMethod === 'pickup'} onChange={handleChange} className="form-radio mr-2"/> {T_FORM.pickup}</label>
                        <label className="flex items-center"><input type="radio" name="deliveryMethod" value="delivery" checked={formData.deliveryMethod === 'delivery'} onChange={handleChange} className="form-radio mr-2"/> {T_FORM.delivery}</label>
                    </div>
                 </div>
                 {formData.deliveryMethod === 'delivery' && (
                     <>
                        <div className="md:col-span-2">
                            <label htmlFor="deliveryAddressSmalec" className="form-label">
                              <span>{T_FORM.deliveryAddressLabel}</span>
                              <Tooltip text={T_FORM.tooltips.deliveryAddress} />
                            </label>
                            <input type="text" id="deliveryAddressSmalec" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} className="form-input" placeholder={T_FORM.addressPlaceholder} required={true} aria-required="true" ref={el => formRefs.current.deliveryAddress = el} aria-invalid={!!errors.deliveryAddress} aria-describedby="deliveryAddressSmalec-error" />
                            {errors.deliveryAddress && <p id="deliveryAddressSmalec-error" role="alert" className="text-red-500 text-sm mt-1">{errors.deliveryAddress}</p>}
                        </div>
                         <div>
                             <label htmlFor="deliveryTimeSmalec" className="form-label"><span>{T_FORM.deliveryTimeLabel}</span></label>
                             <select id="deliveryTimeSmalec" name="deliveryTime" value={formData.deliveryTime} onChange={handleChange} className="form-select">
                                {Object.values(timeOptions).map(opt => <option key={opt} value={opt}>{opt}</option>)}
                             </select>
                        </div>
                    </>
                 )}
            </div>
        </fieldset>

        <fieldset>
            <legend>{T_FORM.additionalInfoSection}</legend>
            <div className="space-y-6">
                <div>
                    <label htmlFor="occasionSmalec" className="form-label"><span>{T_FORM.occasionLabel}</span></label>
                    <input type="text" id="occasionSmalec" name="occasion" value={formData.occasion} onChange={handleChange} className="form-input" placeholder={T_FORM.occasionPlaceholder} />
                </div>
                 <div>
                    <label htmlFor="specialNotesSmalec" className="form-label"><span>{T_FORM.specialNotesLabel}</span></label>
                    <textarea id="specialNotesSmalec" name="specialNotes" value={formData.specialNotes} onChange={handleChange} className="form-textarea" rows={3} placeholder={T_FORM.specialNotesPlaceholder}></textarea>
                </div>
                 <div>
                    <label htmlFor="allergiesSmalec" className="form-label"><span>{T_FORM.allergiesLabel}</span></label>
                    <textarea id="allergiesSmalec" name="allergies" value={formData.allergies} onChange={handleChange} className="form-textarea" rows={2} placeholder={T_FORM.allergiesPlaceholder}></textarea>
                </div>
            </div>
        </fieldset>

         <fieldset>
             <legend>{T_FORM.contactSection}</legend>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="customerNameSmalec" className="form-label"><span>{T_FORM.nameLabel}</span></label>
                  <input type="text" id="customerNameSmalec" name="customerName" value={formData.customerName} onChange={handleChange} className="form-input" placeholder={T_FORM.namePlaceholder} required aria-required="true" ref={el => formRefs.current.customerName = el} aria-invalid={!!errors.customerName} aria-describedby="customerNameSmalec-error" />
                  {errors.customerName && <p id="customerNameSmalec-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerName}</p>}
                </div>
                <div>
                  <label htmlFor="customerPhoneSmalec" className="form-label">
                    <span>{T_FORM.phoneLabel}</span>
                    <Tooltip text={T_FORM.tooltips.customerPhone} />
                  </label>
                  <input type="tel" id="customerPhoneSmalec" name="customerPhone" value={formData.customerPhone} onChange={handleChange} className="form-input" placeholder={T_FORM.phonePlaceholder} required aria-required="true" ref={el => formRefs.current.customerPhone = el} aria-invalid={!!errors.customerPhone} aria-describedby="customerPhoneSmalec-error" />
                  {errors.customerPhone && <p id="customerPhoneSmalec-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>}
                </div>
                 <div className="md:col-span-2">
                    <label htmlFor="customerEmailSmalec" className="form-label">
                      <span>{T_FORM.emailLabel}</span>
                      <Tooltip text={T_FORM.tooltips.customerEmail} />
                    </label>
                    <input type="email" id="customerEmailSmalec" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="form-input" placeholder={T_FORM.emailPlaceholder} required aria-required="true" ref={el => formRefs.current.customerEmail = el} aria-invalid={!!errors.customerEmail} aria-describedby="customerEmailSmalec-error" />
                    {errors.customerEmail && <p id="customerEmailSmalec-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>}
                </div>
            </div>
        </fieldset>

        <fieldset>
             <legend>{T_FORM.invoiceSection}</legend>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" id="wantsInvoiceSmalec" name="wantsInvoice" checked={formData.wantsInvoice} onChange={handleChange} className="form-checkbox mr-3" /> 
                <span className="text-sm">{T_FORM.wantsInvoiceLabel}</span>
            </label>
             {formData.wantsInvoice && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-slate-200">
                     <div>
                        <label htmlFor="companyNameSmalec" className="form-label"><span>{T_FORM.companyNameLabel}</span></label>
                        <input type="text" id="companyNameSmalec" name="companyName" value={formData.companyName} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.companyName = el} aria-invalid={!!errors.companyName} />
                        {errors.companyName && <p role="alert" className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
                     </div>
                      <div>
                        <label htmlFor="vatIdSmalec" className="form-label">
                          <span>{T_FORM.vatIdLabel}</span>
                          <Tooltip text={T_FORM.tooltips.vatId} />
                        </label>
                        <input type="text" id="vatIdSmalec" name="vatId" value={formData.vatId} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.vatId = el} aria-invalid={!!errors.vatId} />
                         {errors.vatId && <p role="alert" className="text-red-500 text-sm mt-1">{errors.vatId}</p>}
                     </div>
                     <div className="md:col-span-2">
                        <label htmlFor="companyAddressSmalec" className="form-label"><span>{T_FORM.companyAddressLabel}</span></label>
                        <input type="text" id="companyAddressSmalec" name="companyAddress" value={formData.companyAddress} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.companyAddress = el} aria-invalid={!!errors.companyAddress} />
                         {errors.companyAddress && <p role="alert" className="text-red-500 text-sm mt-1">{errors.companyAddress}</p>}
                     </div>
                 </div>
             )}
        </fieldset>

        <div className="space-y-4">
            <label htmlFor="consentSmalec" className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center">
                  <input type="checkbox" id="consentSmalec" name="consent" checked={formData.consent} onChange={handleChange} className="form-checkbox mr-3" required aria-required="true" ref={el => formRefs.current.consent = el} aria-invalid={!!errors.consent} aria-describedby="consentSmalec-error" /> 
                  <span className="text-sm">{T_FORM.consentLabel}</span>
                </span>
                <Tooltip text={T_FORM.tooltips.consent} />
            </label>
            {errors.consent && <p id="consentSmalec-error" role="alert" className="text-red-500 text-sm mt-1 ml-8">{errors.consent}</p>}
             <label htmlFor="saveDetailsSmalec" className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center">
                  <input type="checkbox" id="saveDetailsSmalec" name="saveDetails" checked={formData.saveDetails} onChange={handleChange} className="form-checkbox mr-3" /> 
                  <span className="text-sm">{T_FORM.saveDetailsLabel}</span>
                </span>
                <Tooltip text={T_FORM.tooltips.saveDetails} />
            </label>
        </div>
        
        <div className="text-center total-cost-box" aria-live="polite">
            <span className="text-xl font-bold">{T_FORM.totalCostLabel} {totalCost.toFixed(2)} zł</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-200">
            <button type="button" onClick={() => handleSubmission('whatsapp')} className="btn-success w-full text-lg">
                {T_FORM.submitButtonWhatsapp}
            </button>
            <button type="button" onClick={() => handleSubmission('email')} className="btn-info w-full text-lg">
                {T_FORM.submitButtonEmail}
            </button>
        </div>
      </form>
    </div>
  );
};

export default SmalecOrderForm;