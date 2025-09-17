import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import DynamicHero from '../components/DynamicHero';
import { HeroSlide } from '../types';

const aboutSlides: HeroSlide[] = [
  {
    id: 'mission',
    image: '/images/Kim jestesmy .jpg',
    subtitleKey: 'about_hero_slide_1_subtitle',
    titleKey: 'about_hero_slide_1_title',
    descriptionKey: 'about_hero_slide_1_desc',
  },
  {
    id: 'team',
    image: '/images/Nasza Galeria1.png',
    subtitleKey: 'about_hero_slide_2_subtitle',
    titleKey: 'about_hero_slide_2_title',
    descriptionKey: 'about_hero_slide_2_desc',
  },
  {
    id: 'values',
    image: '/images/nasze wartosci.jpg',
    subtitleKey: 'about_hero_slide_3_subtitle',
    titleKey: 'about_hero_slide_3_title',
    descriptionKey: 'about_hero_slide_3_desc',
  },
];

const valuesData = [
  {
    id: 1,
    image: '/images/Profesjonalizm.jpg',
    titleKey: 'about_value_1_title',
    descriptionKey: 'about_value_1_desc',
  },
  {
    id: 2,
    image: '/images/Nowoczesne Narzędzia.jpg',
    titleKey: 'about_value_2_title',
    descriptionKey: 'about_value_2_desc',
  },
  {
    id: 3,
    image: '/images/Indywidualne Podejście.jpg',
    titleKey: 'about_value_3_title',
    descriptionKey: 'about_value_3_desc',
  },
];

const ValueCard: React.FC<{ image: string; title: string; description:string }> = ({ image, title, description }) => (
    <div className="glowing-border bg-gray-800/80 rounded-lg text-center border border-gray-700 transition-all duration-300 group transform hover:-translate-y-2 hover:shadow-xl hover:shadow-green-600/40 hover:border-green-500 overflow-hidden">
        <div className="h-48 overflow-hidden">
             <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"/>
        </div>
        <div className="p-6">
            <h3 className="text-xl font-semibold mb-2 transition-colors group-hover:text-green-400">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </div>
    </div>
);

const PlatformCard: React.FC<{ title: string; description: string; imageUrl: string; link: string }> = ({ title, description, imageUrl, link }) => {
    const { t } = useTranslations();
    return (
        <a href={link} target="_blank" rel="noopener noreferrer" className="block group h-[350px] [perspective:1000px]">
            <div className="glowing-border relative h-full w-full rounded-lg transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Face */}
                <div className="absolute h-full w-full rounded-lg overflow-hidden [backface-visibility:hidden] border border-gray-700 shadow-lg">
                    <img src={imageUrl} alt={title} className="w-full h-full object-cover absolute inset-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-10">
                        <h4 className="text-2xl font-bold text-red-400">{title}</h4>
                    </div>
                </div>

                {/* Back Face */}
                <div className="absolute h-full w-full rounded-lg [backface-visibility:hidden] [transform:rotateY(180deg)] bg-gray-800 border border-gray-700 p-6 flex flex-col justify-center items-center text-center">
                    <h4 className="text-2xl font-bold text-red-400 mb-4">{title}</h4>
                    <p className="text-gray-300 text-sm mb-4">{description}</p>
                    <div className="mt-auto inline-flex items-center text-sm font-semibold text-white bg-red-600/90 px-4 py-2 rounded-full">
                        <span>{t('platform_button_visit')}</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                    </div>
                </div>
            </div>
        </a>
    );
};

const GalleryModal: React.FC<{ images: string[]; selectedIndex: number; onClose: () => void; onNext: () => void; onPrev: () => void; }> = ({ images, selectedIndex, onClose, onNext, onPrev }) => {
    return (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center" onClick={onClose}>
            <button onClick={(e) => { e.stopPropagation(); onClose(); }} className="absolute top-4 right-4 text-white text-4xl hover:text-green-500 transition-colors">&times;</button>
            <button onClick={(e) => { e.stopPropagation(); onPrev(); }} className="absolute left-4 md:left-8 text-white text-4xl hover:text-green-500 transition-colors p-2 rounded-full bg-black/30 hover:bg-black/50">&#8249;</button>
            <button onClick={(e) => { e.stopPropagation(); onNext(); }} className="absolute right-4 md:right-8 text-white text-4xl hover:text-green-500 transition-colors p-2 rounded-full bg-black/30 hover:bg-black/50">&#8250;</button>
            
            <div className="relative max-w-4xl max-h-[90vh] p-4" onClick={(e) => e.stopPropagation()}>
                <img src={images[selectedIndex]} alt={`Gallery image ${selectedIndex + 1}`} className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl shadow-red-500/20" />
            </div>
        </div>
    );
};


const AboutPage: React.FC = () => {
    const { t } = useTranslations();
    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

    const galleryImages = [
      '/images/Nasza Galeria.png',
      '/images/Nasza Galeria1.png',
      '/images/Nasza Galeria2.png',
      '/images/Nasza Galeria3.png',
      '/images/Nasza Galeria4.png',
      '/images/Nasza Galeria5.png',
      '/images/Nasza Galeria6.png',
    ];

    const handleOpenModal = (index: number) => setSelectedImageIndex(index);
    
    // FIX: Completed component. Added useCallback to memoize handlers for useEffect dependency array.
    const handleCloseModal = useCallback(() => setSelectedImageIndex(null), []);

    const handleNextImage = useCallback(() => {
        setSelectedImageIndex(prev => (prev === null ? 0 : (prev + 1) % galleryImages.length));
    }, [galleryImages.length]);
    
    const handlePrevImage = useCallback(() => {
        setSelectedImageIndex(prev => (prev === null ? 0 : (prev - 1 + galleryImages.length) % galleryImages.length));
    }, [galleryImages.length]);

    useEffect(() => {
      const handleKeyDown = (e: KeyboardEvent) => {
        if (selectedImageIndex !== null) {
          if (e.key === 'Escape') handleCloseModal();
          if (e.key === 'ArrowRight') handleNextImage();
          if (e.key === 'ArrowLeft') handlePrevImage();
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }, [selectedImageIndex, handleCloseModal, handleNextImage, handlePrevImage]);

    return (
      <div className="space-y-24 md:space-y-32">
        <DynamicHero slides={aboutSlides} />
  
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
          <div className="glowing-border max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-2xl hover:shadow-xl hover:shadow-green-600/40 border border-gray-700 transition-shadow duration-300">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">{t('about_who_we_are_title')}</h2>
              <p className="text-gray-300 text-lg text-center leading-relaxed">{t('about_who_we_are_desc')}</p>
          </div>
        </section>
  
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('about_process_title')}</h2>
            <div className="grid md:grid-cols-4 gap-8">
                <div className="text-center p-4">
                    <h3 className="text-xl font-semibold mb-2 text-red-400">{t('about_process_step_1_title')}</h3>
                    <p className="text-gray-400">{t('about_process_step_1_desc')}</p>
                </div>
                <div className="text-center p-4">
                    <h3 className="text-xl font-semibold mb-2 text-red-400">{t('about_process_step_2_title')}</h3>
                    <p className="text-gray-400">{t('about_process_step_2_desc')}</p>
                </div>
                <div className="text-center p-4">
                    <h3 className="text-xl font-semibold mb-2 text-red-400">{t('about_process_step_3_title')}</h3>
                    <p className="text-gray-400">{t('about_process_step_3_desc')}</p>
                </div>
                <div className="text-center p-4">
                    <h3 className="text-xl font-semibold mb-2 text-red-400">{t('about_process_step_4_title')}</h3>
                    <p className="text-gray-400">{t('about_process_step_4_desc')}</p>
                </div>
            </div>
        </section>
  
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('about_platforms_title')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <PlatformCard title={t('about_platform_1_title')} description={t('about_platform_1_desc')} imageUrl="/images/kvk.png" link="https://www.kvk.nl/" />
                <PlatformCard title={t('about_platform_2_title')} description={t('about_platform_2_desc')} imageUrl="/images/digid.png" link="https://www.digid.nl/" />
                <PlatformCard title={t('about_platform_3_title')} description={t('about_platform_3_desc')} imageUrl="/images/belastingdienst.png" link="https://www.belastingdienst.nl/" />
            </div>
        </section>
  
        <section className="bg-gray-800/50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('about_values_title')}</h2>
                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {valuesData.map(value => (
                        <ValueCard
                            key={value.id}
                            image={value.image}
                            title={t(value.titleKey)}
                            description={t(value.descriptionKey)}
                        />
                    ))}
                </div>
            </div>
        </section>
  
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('about_gallery_title')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {galleryImages.map((src, index) => (
                    <div key={index} className="glowing-border cursor-pointer overflow-hidden rounded-lg group hover:shadow-xl hover:shadow-green-600/40" onClick={() => handleOpenModal(index)}>
                        <img src={src} alt={`Gallery ${index + 1}`} className="w-full h-full aspect-video object-cover transition-transform duration-500 group-hover:scale-110" />
                    </div>
                ))}
            </div>
        </section>
  
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glowing-border grid md:grid-cols-2 gap-12 items-center bg-gray-800/80 p-8 rounded-lg hover:shadow-xl hover:shadow-green-600/40 transition-shadow duration-300">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold mb-4 text-red-400">{t('about_why_worth_it_title')}</h3>
              <ul className="space-y-3 text-lg">
                {[1,2,3,4].map(i => (
                  <li key={i} className="flex items-center justify-center md:justify-start">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    <span>{t(`about_benefit_${i}`)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold mb-4 text-red-400">{t('about_office_title')}</h3>
                <p className="text-lg">{t('about_office_street')}</p>
                <p className="text-lg mb-6">{t('about_office_city')}</p>
                <Link to="/contact" className="inline-block bg-red-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-600 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30">
                  {t('about_cta_button')}
                </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('about_map_title')}</h2>
            <div className="glowing-border rounded-lg overflow-hidden border border-gray-700 hover:shadow-xl hover:shadow-green-600/40 transition-shadow duration-300">
                <iframe
                    src="https://maps.google.com/maps?q=Verrijn%20Stuartlaan%2017,%202288%20EK%20Rijswijk&t=&z=15&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                ></iframe>
            </div>
        </section>

        {selectedImageIndex !== null && (
            <GalleryModal 
                images={galleryImages} 
                selectedIndex={selectedImageIndex}
                onClose={handleCloseModal}
                onNext={handleNextImage}
                onPrev={handlePrevImage}
            />
        )}
      </div>
    );
};

export default AboutPage;