import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MembershipFormData } from '../types';
import Tooltip from '../components/Tooltip';

const USER_DATA_KEY = 'kgw-user-data';

const getInitialState = (): MembershipFormData => ({
  fullName: '', birthDate: '', address: '', phone: '', email: '', municipality: '',
  ageGroup: '18+', skills: [], otherSkill: '', experience: '', motivation: '',
  emergencyContactName: '', emergencyContactPhone: '',
  guardianName: '', guardianContact: '', guardianConsent: false,
  statuteConsent: false, dataProcessingConsent: false, feeConsent: false,
  participationConsent: false, signatureAlternative: false, saveDetails: false,
});


const JoinPage: React.FC = () => {
  const { t, language } = useLanguage();
  const T_FORM = t.join.form;

  const [formData, setFormData] = useState<MembershipFormData>(getInitialState());
  const [errors, setErrors] = useState<Partial<Record<keyof MembershipFormData, string>>>({});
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
                fullName: savedData.name || '',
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
            fullName: '',
            email: '',
            phone: '',
        }));
    } catch (e) {
        console.error("Failed to clear user data", e);
    }
  };


  const isUnderage = formData.ageGroup === '13-17';

  const validateForm = (): Partial<Record<keyof MembershipFormData, string>> => {
    const newErrors: Partial<Record<keyof MembershipFormData, string>> = {};
    const phoneRegex = /^\+?[0-9-()\s]{9,18}$/;
    const emailRegex = /\S+@\S+\.\S+/;
    
    const requiredFields: (keyof MembershipFormData)[] = [
        'fullName', 'birthDate', 'address', 'phone', 'email', 'municipality',
        'motivation', 'emergencyContactName', 'emergencyContactPhone'
    ];
    requiredFields.forEach(field => {
        if (!(formData[field] as string)?.trim()) {
            newErrors[field] = T_FORM.errors.required;
        }
    });

    if (formData.email && !newErrors.email && !emailRegex.test(formData.email)) {
        newErrors.email = T_FORM.errors.invalidEmail;
    }
    if (formData.phone && !newErrors.phone && !phoneRegex.test(formData.phone)) {
        newErrors.phone = T_FORM.errors.phone;
    }
    if (formData.emergencyContactPhone && !newErrors.emergencyContactPhone && !phoneRegex.test(formData.emergencyContactPhone)) {
        newErrors.emergencyContactPhone = T_FORM.errors.phone;
    }


    if (isUnderage) {
        if (!formData.guardianName.trim()) newErrors.guardianName = T_FORM.errors.required;
        if (!formData.guardianContact.trim()) {
            newErrors.guardianContact = T_FORM.errors.required;
        } else if (!phoneRegex.test(formData.guardianContact) && !emailRegex.test(formData.guardianContact)) {
            newErrors.guardianContact = T_FORM.errors.invalidGuardianContact;
        }
        if (!formData.guardianConsent) newErrors.guardianConsent = T_FORM.errors.underageConsentRequired;
    }

    const requiredConsents: (keyof MembershipFormData)[] = [
        'statuteConsent', 'dataProcessingConsent', 'feeConsent', 
        'participationConsent', 'signatureAlternative'
    ];
    requiredConsents.forEach(consent => {
        if (!formData[consent]) {
            newErrors[consent] = T_FORM.errors.consentRequired;
        }
    });

    return newErrors;
  };

  const formatMessage = (): string => {
      let msg = `Deklaracja Członkowska - ${formData.fullName}\n\n`;
      msg += `--- DANE KANDYDATA ---\n`;
      msg += `Imię i nazwisko: ${formData.fullName}\n`;
      msg += `Data urodzenia: ${formData.birthDate}\n`;
      msg += `Adres: ${formData.address}\n`;
      msg += `Telefon: ${formData.phone}\n`;
      msg += `Email: ${formData.email}\n`;
      msg += `Miejscowość: ${formData.municipality}\n\n`;

      msg += `--- UMIEJĘTNOŚCI I DOŚWIADCZENIE ---\n`;
      msg += `Wiek: ${formData.ageGroup}\n`;
      msg += `Umiejętności: ${formData.skills.join(', ') || 'Brak'}\n`;
      if(formData.otherSkill) msg += `Inne umiejętności: ${formData.otherSkill}\n`;
      if(formData.experience) msg += `Doświadczenie: ${formData.experience}\n`;
      msg += `Motywacja: ${formData.motivation}\n\n`;

      msg += `--- KONTAKT ALARMOWY ---\n`;
      msg += `Osoba do kontaktu: ${formData.emergencyContactName}\n`;
      msg += `Telefon: ${formData.emergencyContactPhone}\n\n`;

      if (isUnderage) {
          msg += `--- ZGODA OPIEKUNA ---\n`;
          msg += `Opiekun: ${formData.guardianName}\n`;
          msg += `Kontakt do opiekuna: ${formData.guardianContact}\n\n`;
      }
      
      msg += `--- OŚWIADCZENIA ---\n`;
      msg += `Wszystkie wymagane zgody zostały zaakceptowane.\n`;
      
      return msg;
  }

  const handleSubmission = (method: 'whatsapp' | 'email') => {
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
        if (formData.saveDetails) {
            const userData = {
                name: formData.fullName,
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
            const emailUrl = `mailto:${t.contact.email}?subject=${encodeURIComponent(`Deklaracja Członkowska: ${formData.fullName}`)}&body=${encodeURIComponent(message)}`;
            window.location.href = emailUrl;
        }
        setSubmitted(true);
    } else {
        const firstErrorKey = Object.keys(validationErrors)[0] as keyof MembershipFormData;
        formRefs.current[firstErrorKey]?.focus();
    }
  };


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const fieldName = name as keyof MembershipFormData;
    
    setErrors(prev => ({ ...prev, [fieldName]: undefined }));

    if (type === 'checkbox') {
      const { checked } = e.target as HTMLInputElement;
      if (name === 'skills') {
        setFormData(prev => ({
          ...prev,
          skills: checked ? [...prev.skills, value] : prev.skills.filter(act => act !== value)
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: checked }));
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleAgeGroupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, ageGroup: e.target.value as '18+' | '13-17' }));
  };


  if (submitted) {
    return (
      <div className="bg-slate-50 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-2xl card p-12" role="alert">
          <h1 className="text-3xl font-bold mb-4">{T_FORM.success}</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto card p-8 md:p-12">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-12">{t.join.title}</h1>
          
          {prefilledData && (
            <div className="prefill-notification">
              <span>{t.common.prefillNotification.replace('{name}', prefilledData.name)}</span>
              <button onClick={handleClearPrefill}>{t.common.clearButton}</button>
            </div>
          )}

          <form onSubmit={(e) => e.preventDefault()} className="space-y-10" noValidate>
            
            <fieldset>
              <legend>{T_FORM.candidateSection}</legend>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="fullName" className="form-label">
                    <span>{T_FORM.fullName}</span>
                    <Tooltip text={T_FORM.tooltips.fullName} />
                  </label>
                  <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="form-input" placeholder={T_FORM.fullNamePlaceholder} required aria-required="true" aria-invalid={!!errors.fullName} aria-describedby="fullName-error" ref={el => formRefs.current.fullName = el} />
                  {errors.fullName && <p id="fullName-error" role="alert" className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                </div>
                <div>
                  <label htmlFor="birthDate" className="form-label">
                    <span>{T_FORM.birthDate}</span>
                    <Tooltip text={T_FORM.tooltips.birthDate} />
                  </label>
                  <input type="date" id="birthDate" name="birthDate" value={formData.birthDate} onChange={handleChange} className="form-input" required aria-required="true" aria-invalid={!!errors.birthDate} aria-describedby="birthDate-error" ref={el => formRefs.current.birthDate = el} />
                  {errors.birthDate && <p id="birthDate-error" role="alert" className="text-red-500 text-sm mt-1">{errors.birthDate}</p>}
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="address" className="form-label">
                    <span>{T_FORM.address}</span>
                  </label>
                  <input type="text" id="address" name="address" value={formData.address} onChange={handleChange} className="form-input" placeholder={T_FORM.addressPlaceholder} required aria-required="true" aria-invalid={!!errors.address} aria-describedby="address-error" ref={el => formRefs.current.address = el} />
                  {errors.address && <p id="address-error" role="alert" className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>
                <div>
                  <label htmlFor="phone" className="form-label">
                    <span>{T_FORM.phone}</span>
                    <Tooltip text={T_FORM.tooltips.phone} />
                  </label>
                  <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="form-input" placeholder={T_FORM.phonePlaceholder} required aria-required="true" aria-invalid={!!errors.phone} aria-describedby="phone-error" ref={el => formRefs.current.phone = el} />
                  {errors.phone && <p id="phone-error" role="alert" className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="form-label">
                    <span>{T_FORM.email}</span>
                     <Tooltip text={T_FORM.tooltips.email} />
                  </label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} className="form-input" placeholder={T_FORM.emailPlaceholder} required aria-required="true" aria-invalid={!!errors.email} aria-describedby="email-error" ref={el => formRefs.current.email = el} />
                  {errors.email && <p id="email-error" role="alert" className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>
                <div className="md:col-span-2">
                  <label htmlFor="municipality" className="form-label">
                    <span>{T_FORM.municipality}</span>
                    <Tooltip text={T_FORM.tooltips.municipality} />
                  </label>
                  <input type="text" id="municipality" name="municipality" value={formData.municipality} onChange={handleChange} className="form-input" placeholder={T_FORM.municipalityPlaceholder} required aria-required="true" aria-invalid={!!errors.municipality} aria-describedby="municipality-error" ref={el => formRefs.current.municipality = el} />
                  {errors.municipality && <p id="municipality-error" role="alert" className="text-red-500 text-sm mt-1">{errors.municipality}</p>}
                </div>
              </div>
            </fieldset>

            <fieldset>
              <legend>{T_FORM.statusSection}</legend>
              <div>
                <label className="form-label"><span>{T_FORM.ageGroup}</span></label>
                <div className="flex gap-6 mt-2">
                  <label className="flex items-center"><input type="radio" name="ageGroup" value="18+" checked={!isUnderage} onChange={handleAgeGroupChange} className="form-radio mr-2"/> {T_FORM.age18plus}</label>
                  <label className="flex items-center"><input type="radio" name="ageGroup" value="13-17" checked={isUnderage} onChange={handleAgeGroupChange} className="form-radio mr-2"/> {T_FORM.age1317}</label>
                </div>
              </div>
            </fieldset>

            <fieldset>
                <legend>{T_FORM.skillsSection}</legend>
                <div className="space-y-4">
                    <div>
                        <label className="form-label">
                          <span>{T_FORM.skillsLabel}</span>
                          <Tooltip text={T_FORM.tooltips.skills} />
                        </label>
                        <div className="grid grid-cols-2 gap-4 mt-2">
                            {Object.entries(T_FORM.skills).map(([key, label]) => (
                                <label key={key} className="flex items-center">
                                    <input type="checkbox" name="skills" value={language === 'pl' ? label : key} onChange={handleChange} className="form-checkbox mr-2"/> {label}
                                </label>
                            ))}
                        </div>
                         <input type="text" name="otherSkill" placeholder={T_FORM.otherSkillPlaceholder} onChange={handleChange} className="form-input mt-4" />
                    </div>
                    <div>
                        <label className="form-label" htmlFor="experience"><span>{T_FORM.experienceLabel}</span></label>
                        <textarea id="experience" name="experience" rows={3} onChange={handleChange} className="form-textarea" placeholder={T_FORM.experiencePlaceholder} />
                    </div>
                     <div>
                        <label className="form-label" htmlFor="motivation">
                          <span>{T_FORM.motivationLabel}</span>
                          <Tooltip text={T_FORM.tooltips.motivation} />
                        </label>
                        <textarea id="motivation" name="motivation" rows={3} onChange={handleChange} className="form-textarea" placeholder={T_FORM.motivationPlaceholder} required aria-required="true" aria-invalid={!!errors.motivation} aria-describedby="motivation-error" ref={el => formRefs.current.motivation = el as HTMLTextAreaElement} />
                        {errors.motivation && <p id="motivation-error" role="alert" className="text-red-500 text-sm mt-1">{errors.motivation}</p>}
                    </div>
                </div>
            </fieldset>

            <fieldset>
                 <legend>{T_FORM.emergencyContactSection}</legend>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label htmlFor="emergencyContactName" className="form-label"><span>{T_FORM.emergencyContactName}</span></label>
                        <input type="text" id="emergencyContactName" name="emergencyContactName" onChange={handleChange} className="form-input" placeholder={T_FORM.emergencyContactNamePlaceholder} required aria-required="true" aria-invalid={!!errors.emergencyContactName} ref={el => formRefs.current.emergencyContactName = el} />
                        {errors.emergencyContactName && <p role="alert" className="text-red-500 text-sm mt-1">{errors.emergencyContactName}</p>}
                     </div>
                      <div>
                        <label htmlFor="emergencyContactPhone" className="form-label">
                          <span>{T_FORM.emergencyContactPhone}</span>
                          <Tooltip text={T_FORM.tooltips.emergencyContactPhone} />
                        </label>
                        <input type="tel" id="emergencyContactPhone" name="emergencyContactPhone" onChange={handleChange} className="form-input" placeholder={T_FORM.emergencyContactPhonePlaceholder} required aria-required="true" aria-invalid={!!errors.emergencyContactPhone} ref={el => formRefs.current.emergencyContactPhone = el} />
                        {errors.emergencyContactPhone && <p role="alert" className="text-red-500 text-sm mt-1">{errors.emergencyContactPhone}</p>}
                     </div>
                 </div>
            </fieldset>

            {isUnderage && (
              <fieldset className="fieldset-highlight">
                <legend>{T_FORM.guardianSection}</legend>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="guardianName" className="form-label"><span>{T_FORM.guardianName}</span></label>
                    <input type="text" id="guardianName" name="guardianName" onChange={handleChange} className="form-input" placeholder={T_FORM.guardianNamePlaceholder} required={isUnderage} aria-required={isUnderage} aria-invalid={!!errors.guardianName} aria-describedby="guardianName-error" ref={el => formRefs.current.guardianName = el} />
                     {errors.guardianName && <p id="guardianName-error" role="alert" className="text-red-500 text-sm mt-1">{errors.guardianName}</p>}
                  </div>
                   <div>
                    <label htmlFor="guardianContact" className="form-label">
                      <span>{T_FORM.guardianContact}</span>
                      <Tooltip text={T_FORM.tooltips.guardianContact} />
                    </label>
                    <input type="text" id="guardianContact" name="guardianContact" onChange={handleChange} className="form-input" placeholder={T_FORM.guardianContactPlaceholder} required={isUnderage} aria-required={isUnderage} aria-invalid={!!errors.guardianContact} aria-describedby="guardianContact-error" ref={el => formRefs.current.guardianContact = el} />
                    {errors.guardianContact && <p id="guardianContact-error" role="alert" className="text-red-500 text-sm mt-1">{errors.guardianContact}</p>}
                   </div>
                  <div>
                    <label htmlFor="guardianConsent" className="flex items-center justify-between cursor-pointer">
                        <span className="flex items-center">
                            <input type="checkbox" id="guardianConsent" name="guardianConsent" onChange={handleChange} className="form-checkbox mr-3" required={isUnderage} aria-required={isUnderage} aria-invalid={!!errors.guardianConsent} aria-describedby="guardianConsent-error" ref={el => formRefs.current.guardianConsent = el} /> 
                            <span className="text-sm">{T_FORM.guardianConsent}</span>
                        </span>
                        <Tooltip text={T_FORM.tooltips.consents} />
                    </label>
                    {errors.guardianConsent && <p id="guardianConsent-error" role="alert" className="text-red-500 text-sm mt-1 ml-8">{errors.guardianConsent}</p>}
                  </div>
                </div>
              </fieldset>
            )}

            <fieldset>
                <legend>{T_FORM.declarationsSection}</legend>
                <div className="space-y-4">
                    {['statuteConsent', 'dataProcessingConsent', 'feeConsent', 'participationConsent'].map((key, index) => (
                         <div key={key}>
                             <label htmlFor={key} className="flex items-start justify-between cursor-pointer">
                                <span className="flex items-start">
                                    <input type="checkbox" id={key} name={key} onChange={handleChange} className="form-checkbox mr-3 mt-1 flex-shrink-0" required aria-required="true" aria-invalid={!!errors[key as keyof MembershipFormData]} ref={el => formRefs.current[key] = el} />
                                    <span>{T_FORM[key as keyof typeof T_FORM]}</span>
                                </span>
                                {index === 0 && <Tooltip text={T_FORM.tooltips.consents} />}
                             </label>
                             {errors[key as keyof MembershipFormData] && <p role="alert" className="text-red-500 text-sm mt-1 ml-8">{errors[key as keyof MembershipFormData]}</p>}
                         </div>
                    ))}
                     <div className="pt-4">
                        <label htmlFor="saveDetails" className="flex items-center justify-between cursor-pointer">
                            <span className="flex items-center">
                                <input type="checkbox" id="saveDetails" name="saveDetails" checked={formData.saveDetails} onChange={handleChange} className="form-checkbox mr-3" /> 
                                <span className="text-sm">{T_FORM.saveDetailsLabel}</span>
                            </span>
                             <Tooltip text={T_FORM.tooltips.saveDetails} />
                        </label>
                    </div>
                </div>
            </fieldset>
            
             <fieldset>
                <legend>{T_FORM.signatureSection}</legend>
                <label htmlFor="signatureAlternative" className="flex items-start justify-between cursor-pointer">
                    <span className="flex items-start">
                        <input type="checkbox" id="signatureAlternative" name="signatureAlternative" onChange={handleChange} className="form-checkbox mr-3 mt-1" required aria-required="true" aria-invalid={!!errors.signatureAlternative} ref={el => formRefs.current.signatureAlternative = el} />
                        <span>{T_FORM.signatureAlternative}</span>
                    </span>
                </label>
                {errors.signatureAlternative && <p role="alert" className="text-red-500 text-sm mt-1 ml-8">{errors.signatureAlternative}</p>}
            </fieldset>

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
  );
};

export default JoinPage;