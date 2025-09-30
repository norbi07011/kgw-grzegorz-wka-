
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Page } from '../types';

interface FooterProps {
  navigateTo: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ navigateTo }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gradient-to-br from-slate-800 to-slate-900 mt-20 border-t border-slate-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
          {/* Column 1: About */}
          <div className="space-y-6">
            <h3 className="text-2xl font-serif font-bold text-white">KGW Grzegorzówka</h3>
            <p className="text-slate-300 leading-relaxed">{t.hero.subtitle}</p>
            <div className="flex space-x-4">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-white mb-6">{t.footer.links}</h3>
            <ul className="space-y-3">
              <li><button onClick={() => navigateTo('about')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.about}</button></li>
              <li><button onClick={() => navigateTo('offer')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.offer}</button></li>
              <li><button onClick={() => navigateTo('gallery')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.gallery}</button></li>
              <li><button onClick={() => navigateTo('join')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-red-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.join}</button></li>
            </ul>
          </div>
          
          {/* Column 3: Legal Links */}
           <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-white mb-6">Informacje</h3>
             <ul className="space-y-3">
              <li><button onClick={() => navigateTo('contact')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.contact}</button></li>
              <li><button onClick={() => navigateTo('statute')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.statute}</button></li>
              <li><button onClick={() => navigateTo('privacy')} className="text-slate-300 hover:text-white hover:translate-x-2 transition-all duration-300 flex items-center group"><span className="w-0 h-0.5 bg-blue-500 group-hover:w-4 transition-all duration-300 mr-2"></span>{t.nav.privacy}</button></li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h3 className="text-lg font-semibold tracking-wider uppercase text-white mb-6">{t.footer.social}</h3>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="w-12 h-12 bg-slate-700 hover:bg-blue-600 rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-12 h-12 bg-slate-700 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 rounded-xl flex items-center justify-center text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:-translate-y-1">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.017 0C8.396 0 7.929.013 6.71.072 5.493.131 4.727.333 4.058.63a5.888 5.888 0 00-2.126 1.384 5.888 5.888 0 00-1.384 2.126C.333 4.727.131 5.493.072 6.71.013 7.929 0 8.396 0 12.017s.013 4.088.072 5.307c.059 1.217.261 1.983.558 2.652.306.79.717 1.459 1.384 2.126.667.667 1.336 1.078 2.126 1.384.669.297 1.435.499 2.652.558 1.219.059 1.686.072 5.307.072s4.088-.013 5.307-.072c1.217-.059 1.983-.261 2.652-.558a5.888 5.888 0 002.126-1.384 5.888 5.888 0 001.384-2.126c.297-.669.499-1.435.558-2.652.059-1.219.072-1.686.072-5.307s-.013-4.088-.072-5.307c-.059-1.217-.261-1.983-.558-2.652a5.888 5.888 0 00-1.384-2.126A5.888 5.888 0 0019.67.63c-.669-.297-1.435-.499-2.652-.558C15.999.013 15.532 0 12.011 0H12.017zm-.051 2.164c3.573 0 3.996.013 5.408.072 1.303.059 2.009.272 2.479.452.623.242 1.067.532 1.533.998.466.466.756.91.998 1.533.18.47.393 1.176.452 2.479.059 1.412.072 1.835.072 5.408s-.013 3.996-.072 5.408c-.059 1.303-.272 2.009-.452 2.479-.242.623-.532 1.067-.998 1.533-.466.466-.91.756-1.533.998-.47.18-1.176.393-2.479.452-1.412.059-1.835.072-5.408.072s-3.996-.013-5.408-.072c-1.303-.059-2.009-.272-2.479-.452-.623-.242-1.067-.532-1.533-.998a4.134 4.134 0 01-.998-1.533c-.18-.47-.393-1.176-.452-2.479-.059-1.412-.072-1.835-.072-5.408s.013-3.996.072-5.408c.059-1.303.272-2.009.452-2.479.242-.623.532-1.067.998-1.533.466-.466.91-.756 1.533-.998.47-.18 1.176-.393 2.479-.452 1.412-.059 1.835-.072 5.408-.072z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M12.017 15.337a3.32 3.32 0 100-6.64 3.32 3.32 0 000 6.64zm0-8.472a5.152 5.152 0 110 10.304 5.152 5.152 0 010-10.304z" clipRule="evenodd" />
                  <circle cx="17.5" cy="6.5" r="1.2" />
                </svg>
              </a>
            </div>
            <div className="mt-6 text-xs text-slate-400">
              © 2025 KGW Grzegorzówka<br />
              Wszystkie prawa zastrzeżone
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;