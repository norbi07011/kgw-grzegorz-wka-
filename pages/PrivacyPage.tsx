
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const PrivacyPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-white py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">{t.privacy.title}</h1>
          <div className="prose lg:prose-lg max-w-none text-charcoal-700 prose-h2:font-serif">
            <p>{t.privacy.content}</p>
            
            <h2>1. Administrator Danych Osobowych</h2>
            <p>
                Administratorem Twoich danych osobowych jest Koło Gospodyń Wiejskich w Grzegorzówce z siedzibą w Grzegorzówce.
            </p>
             <h2>2. Cele Przetwarzania Danych</h2>
            <p>
                Twoje dane osobowe przetwarzane są w celu: obsługi członkostwa w Kole, odpowiedzi na zapytania z formularza kontaktowego, realizacji zamówień oraz w celach statutowych organizacji.
            </p>
             <h2>3. Twoje Prawa</h2>
            <p>
                Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia, ograniczenia przetwarzania oraz wniesienia sprzeciwu wobec przetwarzania.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;