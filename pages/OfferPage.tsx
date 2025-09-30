import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Page } from '../types';
import OrderForm from '../components/OrderForm';
import EnhancedSmalecOrderForm from '../components/EnhancedSmalecOrderForm';
import CakeOrderForm from '../components/CakeOrderForm';

interface OfferPageProps {
  navigateTo: (page: Page, subject?: string) => void;
}

const OfferPage: React.FC<OfferPageProps> = ({ navigateTo }) => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">{t.offer.title}</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Odkryj naszą szeroka ofertę produktów tradycyjnych i nowoczesnych rozwiązań kulinarnych
          </p>
        </div>

        {/* Products Section */}
        <section className="mb-24">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-4xl font-bold text-slate-800 mb-6">{t.offer.productsTitle}</h2>
            <p className="text-lg text-slate-600 leading-relaxed">{t.offer.productsDesc}</p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-8">
            <div className="card-interactive p-8 text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🥟</div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">{t.offer.pierogi.title}</h3>
              <p className="text-slate-600">{t.offer.pierogi.desc}</p>
            </div>
            <div className="card-interactive p-8 text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🥓</div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">{t.offer.smalec.title}</h3>
              <p className="text-slate-600">{t.offer.smalec.desc}</p>
            </div>
            <div className="card-interactive p-8 text-center group">
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🎂</div>
              <h3 className="text-2xl font-bold text-red-600 mb-4">Torty i Placki</h3>
              <p className="text-slate-600">Wyjątkowe torty i placki na każdą okazję, przygotowywane według indywidualnych życzeń</p>
            </div>
          </div>

          <div className="mt-20 space-y-20">
             <div className="max-w-4xl mx-auto">
               <OrderForm />
             </div>
             
             <div className="bg-gradient-to-br from-amber-50 to-orange-50 py-16 rounded-3xl">
               <div className="max-w-4xl mx-auto">
                 <EnhancedSmalecOrderForm />
               </div>
             </div>
             
             <div className="bg-gradient-to-br from-pink-50 to-rose-50 py-16 rounded-3xl">
               <div className="max-w-4xl mx-auto">
                 <CakeOrderForm />
               </div>
             </div>
          </div>

        </section>

        {/* Divider */}
        <div className="relative flex py-8 items-center max-w-2xl mx-auto">
            <div className="flex-grow border-t border-slate-300"></div>
            <span className="flex-shrink mx-6 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </span>
            <div className="flex-grow border-t border-slate-300"></div>
        </div>

        {/* Rental Section */}
        <section className="mt-10">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold">{t.offer.rentalTitle}</h2>
            <p className="mt-4 text-charcoal-700 text-lg">{t.offer.rentalDesc}</p>
          </div>

          <div className="mt-12 card p-8 max-w-3xl mx-auto">
            <h3 className="text-xl font-semibold text-charcoal-700">{t.offer.rentalItems}</h3>
            <p className="mt-4 text-charcoal-700">{t.offer.rentalRules}</p>
          </div>
          <div className="text-center mt-12">
             <button
              onClick={() => navigateTo('contact', t.contact.form.subjects.rental)}
              className="btn-dark"
            >
              {t.offer.availabilityButton}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OfferPage;