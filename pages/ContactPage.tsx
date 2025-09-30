import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ContactFormData } from '../types';
import Tooltip from '../components/Tooltip';

interface ContactPageProps {
  defaultSubject?: string;
}

const USER_DATA_KEY = 'kgw-user-data';

const getInitialState = (defaultSubject = ''): ContactFormData => ({
  name: '', email: '', phone: '',
  subject: defaultSubject,
  message: '', consent: false, saveDetails: false,
});


const ContactPage: React.FC<ContactPageProps> = ({ defaultSubject = '' }) => {
  const { t } = useLanguage();
  const T_FORM = t.contact.form;
  const subjects = T_FORM.subjects;
  const subjectOptions = [subjects.order, subjects.rental, subjects.cooperation, subjects.membership, subjects.other];

  const initialState = getInitialState(defaultSubject || subjectOptions[0]);
  const [formData, setFormData] = useState<ContactFormData>(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prefilledData, setPrefilledData] = useState<{name: string} | null>(null);
  const formRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    try {
        const savedDataJSON = localStorage.getItem(USER_DATA_KEY);
        if (savedDataJSON) {
            const savedData = JSON.parse(savedDataJSON);
            setFormData(prev => ({
                ...prev,
                name: savedData.name || '',
                email: savedData.email || '',
                phone: savedData.phone || '',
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
            name: '',
            email: '',
            phone: '',
        }));
    } catch (e) {
        console.error("Failed to clear user data", e);
    }
  };

  useEffect(() => {
    if (defaultSubject) {
      setFormData(prev => ({ ...prev, subject: defaultSubject }));
    }
  }, [defaultSubject]);

  const validateForm = (): Partial<Record<keyof ContactFormData, string>> => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};
    const phoneRegex = /^\+?[0-9-()\s]{9,18}$/;

    if (!formData.name.trim()) newErrors.name = T_FORM.errors.required;
    if (!formData.email.trim()) {
      newErrors.email = T_FORM.errors.required;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = T_FORM.errors.invalidEmail;
    }
    if (formData.phone.trim() && !phoneRegex.test(formData.phone)) {
        newErrors.phone = T_FORM.errors.phone;
    }
    if (!formData.message.trim()) newErrors.message = T_FORM.errors.required;
    if (!formData.consent) newErrors.consent = T_FORM.errors.consentRequired;

    return newErrors;
  };

  const formatMessage = (): string => {
      let msg = `Wiadomość z formularza kontaktowego\n\n`;
      msg += `Temat: ${formData.subject}\n`;
      msg += `Imię i nazwisko: ${formData.name}\n`;
      msg += `Email: ${formData.email}\n`;
      if (formData.phone) msg += `Telefon: ${formData.phone}\n`;
      msg += `\n--- WIADOMOŚĆ ---\n${formData.message}\n`;
      return msg;
  }

  const handleSubmission = (method: 'whatsapp' | 'email') => {
      const validationErrors = validateForm();
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length === 0) {
          if (formData.saveDetails) {
            const userData = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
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
              const emailUrl = `mailto:${t.contact.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(message)}`;
              window.location.href = emailUrl;
          }
          setSubmitted(true);
      } else {
          const firstErrorKey = Object.keys(validationErrors)[0] as keyof ContactFormData;
          formRefs.current[firstErrorKey]?.focus();
      }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    const fieldName = name as keyof ContactFormData;
    if (errors[fieldName]) {
        setErrors(prev => ({...prev, [fieldName]: undefined }));
    }

    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, attachment: e.target.files![0] }));
    }
  };
  
  if (submitted) {
    return (
      <div className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl card p-12" role="alert">
          <h1 className="text-3xl font-bold mb-4">{T_FORM.success}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16">{t.contact.title}</h1>
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Info Section */}
          <div className="card p-8">
            <h2 className="text-3xl font-bold mb-6">{t.contact.info}</h2>
            <div className="space-y-4 text-slate-600">
              <p className="font-semibold text-lg text-slate-800">{t.contact.name}</p>
              <p>{t.contact.address}</p>
              <p>{t.contact.nip}</p>
              <p>{t.contact.regon}</p>
              <hr className="my-2"/>
              <p>{t.contact.phone}</p>
              <p>{t.contact.email}</p>
              <p>{t.contact.hours}</p>
            </div>
            <div className="mt-8 h-80 bg-gray-200 rounded-lg overflow-hidden shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2568.18244498565!2d22.10985831571286!3d49.9125349794046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473cf60b8e64e1c5%3A0x8f338b1f592f7e7!2sGrzegorz%C3%B3wka%20123%2C%2036-030%20Grzegorz%C3%B3wka%2C%20Polska!5e0!3m2!1spl!2spl!4v1620912345678"
                title={t.contact.address}
                className="w-full h-full"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
          
          {/* Form Section */}
          <div className="card p-8">
            <h2 className="text-3xl font-bold mb-6">{t.contact.formTitle}</h2>
            {prefilledData && (
                <div className="prefill-notification">
                    <span>{t.common.prefillNotification.replace('{name}', prefilledData.name)}</span>
                    <button onClick={handleClearPrefill}>{t.common.clearButton}</button>
                </div>
            )}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="form-label"><span>{T_FORM.name}</span></label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required aria-required="true" className="form-input" placeholder={T_FORM.namePlaceholder} aria-invalid={!!errors.name} aria-describedby="name-error" ref={el => formRefs.current.name = el} />
                {errors.name && <p id="name-error" role="alert" className="text-red-500 text-sm mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="form-label">
                  <span>{T_FORM.email}</span>
                  <Tooltip text={T_FORM.tooltips.email} />
                </label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required aria-required="true" className="form-input" placeholder={T_FORM.emailPlaceholder} aria-invalid={!!errors.email} aria-describedby="email-error" ref={el => formRefs.current.email = el} />
                {errors.email && <p id="email-error" role="alert" className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>
              <div>
                 <label htmlFor="phone" className="form-label">
                    <span>{T_FORM.phone}</span>
                    <Tooltip text={T_FORM.tooltips.phone} />
                 </label>
                 <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder={T_FORM.phonePlaceholder} aria-invalid={!!errors.phone} aria-describedby="phone-error" />
                 {errors.phone && <p id="phone-error" role="alert" className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>
              <div>
                 <label htmlFor="subject" className="form-label"><span>{T_FORM.subject}</span></label>
                 <select id="subject" name="subject" value={formData.subject} onChange={handleChange} className="form-select">
                    {subjectOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                 </select>
              </div>
              <div>
                <label htmlFor="message" className="form-label"><span>{T_FORM.message}</span></label>
                <textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required aria-required="true" className="form-textarea" placeholder={T_FORM.messagePlaceholder} aria-invalid={!!errors.message} aria-describedby="message-error" ref={el => formRefs.current.message = el as HTMLTextAreaElement}></textarea>
                {errors.message && <p id="message-error" role="alert" className="text-red-500 text-sm mt-1">{errors.message}</p>}
              </div>
              <div>
                <label className="form-label">
                  <span>{T_FORM.attachment}</span>
                  <Tooltip text={T_FORM.tooltips.attachment} />
                </label>
                <input type="file" name="attachment" onChange={handleFileChange} className="mt-1 block w-full text-sm text-slate-500" />
              </div>
              <div className="space-y-4">
                <label htmlFor="consent" className="flex items-center justify-between cursor-pointer">
                    <span className="flex items-center">
                      <input type="checkbox" id="consent" name="consent" checked={formData.consent} onChange={handleChange} required aria-required="true" className="form-checkbox mr-3" aria-invalid={!!errors.consent} aria-describedby="consent-error" ref={el => formRefs.current.consent = el} /> 
                      <span className="text-sm">{T_FORM.consent}</span>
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
        </div>
      </div>
    </div>
  );
};

export default ContactPage;