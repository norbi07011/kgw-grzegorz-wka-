import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { PierogiOrderFormData } from '../types';
import Tooltip from './Tooltip';

const PRICES = {
  pierogiRuskie: 1.50,
  pierogiKapusta: 1.50,
  delivery: 15.00,
};

const USER_DATA_KEY = 'kgw-user-data';

type FormField = keyof PierogiOrderFormData | 'minQuantity';

const getInitialState = (timeOptions: Record<string, string>): PierogiOrderFormData => ({
    pierogiRuskie: 0,
    pierogiKapusta: 0,
    deliveryDate: '',
    deliveryMethod: 'pickup',
    deliveryAddress: '',
    deliveryTime: Object.values(timeOptions)[0],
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

const OrderForm: React.FC = () => {
  const { t } = useLanguage();
  const T_FORM = t.offer.orderForm;
  const timeOptions = T_FORM.deliveryTimeOptions;

  const [formData, setFormData] = useState<PierogiOrderFormData>(getInitialState(timeOptions));
  const [totalCost, setTotalCost] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<FormField, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefilledData, setPrefilledData] = useState<{name: string} | null>(null);
  const formRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const itemsCost =
      (formData.pierogiRuskie * PRICES.pierogiRuskie) +
      (formData.pierogiKapusta * PRICES.pierogiKapusta);
    const deliveryCost = formData.deliveryMethod === 'delivery' ? PRICES.delivery : 0;
    setTotalCost(itemsCost + deliveryCost);
  }, [formData]);

  useEffect(() => {
    try {
        const savedDataJSON = localStorage.getItem(USER_DATA_KEY);
        if (savedDataJSON) {
            const savedData = JSON.parse(savedDataJSON);
            setFormData(prev => ({
                ...prev,
                customerName: savedData.name || '',
                customerEmail: savedData.email || '',
                customerPhone: savedData.phone || '',
            }));
            setPrefilledData({ name: savedData.name });
        }
    } catch (e) {
        console.error("Failed to load user data from localStorage", e);
    }
  }, []);

  const handleClearPrefill = () => {
    try {
        localStorage.removeItem(USER_DATA_KEY);
        setPrefilledData(null);
        setFormData(prev => ({
            ...prev,
            customerName: '',
            customerEmail: '',
            customerPhone: '',
        }));
    } catch (e) {
        console.error("Failed to clear user data", e);
    }
  };
  
  const validate = (): Partial<Record<FormField, string>> => {
      const newErrors: Partial<Record<FormField, string>> = {};
      const phoneRegex = /^\+?[0-9-()\s]{9,18}$/;
      const vatIdRegex = /^\d{10}$/;

      if (formData.pierogiRuskie <= 0 && formData.pierogiKapusta <= 0) {
          newErrors.minQuantity = T_FORM.errors.minQuantity;
          if (!('pierogiRuskie' in newErrors)) newErrors.pierogiRuskie = ' '; 
      }
      if (!formData.deliveryDate) newErrors.deliveryDate = T_FORM.errors.date;
      if (formData.deliveryMethod === 'delivery' && !formData.deliveryAddress.trim()) {
          newErrors.deliveryAddress = T_FORM.errors.required;
      }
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
    let msg = `NOWE ZAMÓWIENIE - PIEROGI\n\n`;
    msg += `--- ZAMÓWIENIE ---\n`;
    if (formData.pierogiRuskie > 0) msg += `Pierogi ruskie: ${formData.pierogiRuskie} szt.\n`;
    if (formData.pierogiKapusta > 0) msg += `Pierogi z kapustą: ${formData.pierogiKapusta} szt.\n`;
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
              const emailUrl = `mailto:${t.contact.email}?subject=${encodeURIComponent(`Zamówienie na pierogi - ${formData.customerName}`)}&body=${encodeURIComponent(message)}`;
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
    
    if (name.startsWith('pierogi')) {
        setErrors(prev => ({...prev, minQuantity: undefined, pierogiRuskie: undefined, pierogiKapusta: undefined}));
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
      <h2 className="text-3xl font-bold text-center mb-2">{T_FORM.title}</h2>
      
      <div className="mb-8 text-center info-box">
          <h3 className="text-xl font-semibold mb-2">{T_FORM.pricingTitle}</h3>
          <p>{T_FORM.prices.pierogiRuskie}</p>
          <p>{T_FORM.prices.pierogiKapusta}</p>
          <p>{T_FORM.prices.delivery}</p>
      </div>
      
      {prefilledData && (
        <div className="prefill-notification">
            <span>{t.common.prefillNotification.replace('{name}', prefilledData.name)}</span>
            <button onClick={handleClearPrefill}>{t.common.clearButton}</button>
        </div>
      )}

      <form onSubmit={(e) => e.preventDefault()} className="space-y-8" noValidate>
        <fieldset>
          <legend>{T_FORM.yourOrderSection}</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="pierogiRuskie" className="form-label">
                <span>{T_FORM.pierogiRuskieLabel}</span>
                <Tooltip text={T_FORM.tooltips.quantities} />
              </label>
              <input type="number" id="pierogiRuskie" name="pierogiRuskie" min="0" step="1" value={formData.pierogiRuskie} onChange={handleChange} className="form-input" ref={el => formRefs.current.pierogiRuskie = el} aria-invalid={!!errors.pierogiRuskie || !!errors.minQuantity} />
            </div>
            <div>
              <label htmlFor="pierogiKapusta" className="form-label">
                <span>{T_FORM.pierogiKapustaLabel}</span>
                <Tooltip text={T_FORM.tooltips.quantities} />
              </label>
              <input type="number" id="pierogiKapusta" name="pierogiKapusta" min="0" step="1" value={formData.pierogiKapusta} onChange={handleChange} className="form-input" ref={el => formRefs.current.pierogiKapusta = el} aria-invalid={!!errors.pierogiKapusta || !!errors.minQuantity} />
            </div>
          </div>
           {errors.minQuantity && <p id="minQuantity-error" role="alert" className="text-red-500 text-sm mt-2 text-center">{errors.minQuantity}</p>}
        </fieldset>
        
        <fieldset>
            <legend>{T_FORM.deliverySection}</legend>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                 <div>
                    <label htmlFor="deliveryDate" className="form-label">
                      <span>{T_FORM.deliveryDateLabel}</span>
                      <Tooltip text={T_FORM.tooltips.deliveryDate} />
                    </label>
                    <input type="date" id="deliveryDate" name="deliveryDate" value={formData.deliveryDate} onChange={handleChange} className="form-input" required aria-required="true" ref={el => formRefs.current.deliveryDate = el} aria-invalid={!!errors.deliveryDate} aria-describedby="deliveryDate-error" />
                    {errors.deliveryDate && <p id="deliveryDate-error" role="alert" className="text-red-500 text-sm mt-1">{errors.deliveryDate}</p>}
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
                            <label htmlFor="deliveryAddress" className="form-label">
                              <span>{T_FORM.deliveryAddressLabel}</span>
                              <Tooltip text={T_FORM.tooltips.deliveryAddress} />
                            </label>
                            <input type="text" id="deliveryAddress" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} className="form-input" placeholder={T_FORM.addressPlaceholder} required={true} aria-required="true" ref={el => formRefs.current.deliveryAddress = el} aria-invalid={!!errors.deliveryAddress} aria-describedby="deliveryAddress-error" />
                            {errors.deliveryAddress && <p id="deliveryAddress-error" role="alert" className="text-red-500 text-sm mt-1">{errors.deliveryAddress}</p>}
                        </div>
                        <div>
                             <label htmlFor="deliveryTime" className="form-label"><span>{T_FORM.deliveryTimeLabel}</span></label>
                             <select id="deliveryTime" name="deliveryTime" value={formData.deliveryTime} onChange={handleChange} className="form-select">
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
                    <label htmlFor="occasion" className="form-label"><span>{T_FORM.occasionLabel}</span></label>
                    <input type="text" id="occasion" name="occasion" value={formData.occasion} onChange={handleChange} className="form-input" placeholder={T_FORM.occasionPlaceholder} />
                </div>
                 <div>
                    <label htmlFor="specialNotes" className="form-label"><span>{T_FORM.specialNotesLabel}</span></label>
                    <textarea id="specialNotes" name="specialNotes" value={formData.specialNotes} onChange={handleChange} className="form-textarea" rows={3} placeholder={T_FORM.specialNotesPlaceholder}></textarea>
                </div>
                 <div>
                    <label htmlFor="allergies" className="form-label"><span>{T_FORM.allergiesLabel}</span></label>
                    <textarea id="allergies" name="allergies" value={formData.allergies} onChange={handleChange} className="form-textarea" rows={2} placeholder={T_FORM.allergiesPlaceholder}></textarea>
                </div>
            </div>
        </fieldset>

         <fieldset>
             <legend>{T_FORM.contactSection}</legend>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="customerName" className="form-label"><span>{T_FORM.nameLabel}</span></label>
                  <input type="text" id="customerName" name="customerName" value={formData.customerName} onChange={handleChange} className="form-input" placeholder={T_FORM.namePlaceholder} required aria-required="true" ref={el => formRefs.current.customerName = el} aria-invalid={!!errors.customerName} aria-describedby="customerName-error" />
                  {errors.customerName && <p id="customerName-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerName}</p>}
                </div>
                <div>
                  <label htmlFor="customerPhone" className="form-label">
                    <span>{T_FORM.phoneLabel}</span>
                    <Tooltip text={T_FORM.tooltips.customerPhone} />
                  </label>
                  <input type="tel" id="customerPhone" name="customerPhone" value={formData.customerPhone} onChange={handleChange} className="form-input" placeholder={T_FORM.phonePlaceholder} required aria-required="true" ref={el => formRefs.current.customerPhone = el} aria-invalid={!!errors.customerPhone} aria-describedby="customerPhone-error" />
                  {errors.customerPhone && <p id="customerPhone-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerPhone}</p>}
                </div>
                <div className="md:col-span-2">
                    <label htmlFor="customerEmail" className="form-label">
                      <span>{T_FORM.emailLabel}</span>
                      <Tooltip text={T_FORM.tooltips.customerEmail} />
                    </label>
                    <input type="email" id="customerEmail" name="customerEmail" value={formData.customerEmail} onChange={handleChange} className="form-input" placeholder={T_FORM.emailPlaceholder} required aria-required="true" ref={el => formRefs.current.customerEmail = el} aria-invalid={!!errors.customerEmail} aria-describedby="customerEmail-error" />
                    {errors.customerEmail && <p id="customerEmail-error" role="alert" className="text-red-500 text-sm mt-1">{errors.customerEmail}</p>}
                </div>
            </div>
        </fieldset>

         <fieldset>
             <legend>{T_FORM.invoiceSection}</legend>
              <label className="flex items-center cursor-pointer">
                <input type="checkbox" id="wantsInvoice" name="wantsInvoice" checked={formData.wantsInvoice} onChange={handleChange} className="form-checkbox mr-3" /> 
                <span className="text-sm">{T_FORM.wantsInvoiceLabel}</span>
            </label>
             {formData.wantsInvoice && (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 pt-4 border-t border-slate-200">
                     <div>
                        <label htmlFor="companyName" className="form-label"><span>{T_FORM.companyNameLabel}</span></label>
                        <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.companyName = el} aria-invalid={!!errors.companyName} />
                        {errors.companyName && <p role="alert" className="text-red-500 text-sm mt-1">{errors.companyName}</p>}
                     </div>
                      <div>
                        <label htmlFor="vatId" className="form-label">
                          <span>{T_FORM.vatIdLabel}</span>
                          <Tooltip text={T_FORM.tooltips.vatId} />
                        </label>
                        <input type="text" id="vatId" name="vatId" value={formData.vatId} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.vatId = el} aria-invalid={!!errors.vatId} />
                         {errors.vatId && <p role="alert" className="text-red-500 text-sm mt-1">{errors.vatId}</p>}
                     </div>
                     <div className="md:col-span-2">
                        <label htmlFor="companyAddress" className="form-label"><span>{T_FORM.companyAddressLabel}</span></label>
                        <input type="text" id="companyAddress" name="companyAddress" value={formData.companyAddress} onChange={handleChange} className="form-input" required={formData.wantsInvoice} ref={el => formRefs.current.companyAddress = el} aria-invalid={!!errors.companyAddress} />
                         {errors.companyAddress && <p role="alert" className="text-red-500 text-sm mt-1">{errors.companyAddress}</p>}
                     </div>
                 </div>
             )}
        </fieldset>

        <div className="space-y-4">
            <label htmlFor="consent" className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center">
                  <input type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} className="form-checkbox mr-3" required aria-required="true" ref={el => formRefs.current.consent = el} aria-invalid={!!errors.consent} aria-describedby="consent-error" /> 
                  <span className="text-sm">{T_FORM.consentLabel}</span>
                </span>
                <Tooltip text={T_FORM.tooltips.consent} />
            </label>
            {errors.consent && <p id="consent-error" role="alert" className="text-red-500 text-sm mt-1 ml-8">{errors.consent}</p>}
             <label htmlFor="saveDetails" className="flex items-center justify-between cursor-pointer">
                <span className="flex items-center">
                  <input type="checkbox" id="saveDetails" name="saveDetails" checked={formData.saveDetails} onChange={handleChange} className="form-checkbox mr-3" /> 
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

export default OrderForm;