

import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

declare const Swiper: any;

type Category = 'all' | 'workshops' | 'events' | 'products' | 'rental';

interface GalleryItem {
  id: number;
  src: string;
  category: Category;
  alt: string;
}

const galleryImages: GalleryItem[] = [
  { id: 1, src: 'https://picsum.photos/800/600?image=101', category: 'workshops', alt: 'Workshop with participants' },
  { id: 2, src: 'https://picsum.photos/800/600?image=102', category: 'events', alt: 'Outdoor event' },
  { id: 3, src: 'https://picsum.photos/800/600?image=103', category: 'products', alt: 'Homemade dumplings' },
  { id: 4, src: 'https://picsum.photos/800/600?image=104', category: 'rental', alt: 'Set of plates' },
  { id: 5, src: 'https://picsum.photos/800/600?image=105', category: 'workshops', alt: 'Crafting session' },
  { id: 6, src: 'https://picsum.photos/800/600?image=106', category: 'events', alt: 'Community gathering' },
  { id: 7, src: 'https://picsum.photos/800/600?image=108', category: 'products', alt: 'Freshly baked bread' },
  { id: 8, src: 'https://picsum.photos/800/600?image=111', category: 'workshops', alt: 'Cooking class' },
  { id: 9, src: 'https://picsum.photos/800/600?image=112', category: 'events', alt: 'Festival stand' },
  { id: 10, src: 'https://picsum.photos/800/600?image=113', category: 'products', alt: 'Jar of preserves' },
  { id: 11, src: 'https://picsum.photos/800/600?image=115', category: 'rental', alt: 'Tableware arrangement' },
  { id: 12, src: 'https://picsum.photos/800/600?image=116', category: 'workshops', alt: 'Sewing workshop' },
];

const GalleryPage: React.FC = () => {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialSlide, setInitialSlide] = useState(0);
  const swiperRef = useRef(null);

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter(img => img.category === activeCategory);

  const openModal = (index: number) => {
    setInitialSlide(index);
    setIsModalOpen(true);
  };
  
  useEffect(() => {
    if (isModalOpen && swiperRef.current) {
      new Swiper(swiperRef.current, {
        effect: 'coverflow',
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: 'auto',
        initialSlide: initialSlide,
        coverflowEffect: {
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        },
        pagination: {
          el: '.swiper-pagination',
        },
        navigation: {
          nextEl: '.swiper-button-next',
          prevEl: '.swiper-button-prev',
        },
      });
    }
  }, [isModalOpen, initialSlide]);

  const categories: { key: Category; label: string }[] = [
    { key: 'all', label: t.gallery.tags.all },
    { key: 'workshops', label: t.gallery.tags.workshops },
    { key: 'events', label: t.gallery.tags.events },
    { key: 'products', label: t.gallery.tags.products },
    { key: 'rental', label: t.gallery.tags.rental },
  ];

  return (
    <div className="bg-stone-50 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">{t.gallery.title}</h1>
        
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {categories.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={`px-5 py-2 text-sm font-semibold rounded-full transition-all duration-300 transform hover:scale-105 ${
                activeCategory === key ? 'bg-crimson-600 text-white shadow-md' : 'bg-white text-charcoal-700 hover:bg-gray-200 shadow-sm'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredImages.map((image, index) => (
            <div key={image.id} className="aspect-w-1 aspect-h-1 cursor-pointer group overflow-hidden rounded-xl shadow-lg" onClick={() => openModal(index)}>
              <img 
                loading="lazy" 
                src={image.src} 
                alt={image.alt} 
                className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50" onClick={() => setIsModalOpen(false)}>
          <div className="w-full h-full p-4 relative" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-white text-5xl z-50 hover:text-gray-300 transition-colors">&times;</button>
            <div className="swiper-container h-full" ref={swiperRef}>
              <div className="swiper-wrapper">
                {filteredImages.map((image) => (
                  <div key={image.id} className="swiper-slide flex items-center justify-center">
                    <img src={image.src} alt={image.alt} className="object-contain max-w-full max-h-full" />
                  </div>
                ))}
              </div>
              <div className="swiper-pagination"></div>
              <div className="swiper-button-next text-white"></div>
              <div className="swiper-button-prev text-white"></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;