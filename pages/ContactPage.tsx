import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import { ServiceFormType } from '../types';
import ContactFormSelector from '../components/ContactFormSelector';

const ContactPage: React.FC = () => {
  const { t } = useTranslations();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const formTypes = Object.values(ServiceFormType);

  const formFromUrl = searchParams.get('form') as ServiceFormType;
  const activeForm = formFromUrl && formTypes.includes(formFromUrl) 
    ? formFromUrl 
    : ServiceFormType.Callback;

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const checkArrows = useCallback(() => {
    const el = scrollContainerRef.current;
    if (el) {
        const isScrollable = el.scrollWidth > el.clientWidth;
        const buffer = 1; 
        setShowLeftArrow(el.scrollLeft > buffer);
        setShowRightArrow(isScrollable && el.scrollLeft < el.scrollWidth - el.clientWidth - buffer);
    }
  }, []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkArrows();
      container.addEventListener('scroll', checkArrows, { passive: true });
      window.addEventListener('resize', checkArrows);
      
      const observer = new MutationObserver(checkArrows);
      observer.observe(container, { childList: true, subtree: true });

      return () => {
        container.removeEventListener('scroll', checkArrows);
        window.removeEventListener('resize', checkArrows);
        observer.disconnect();
      };
    }
  }, [checkArrows]);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (el) {
        const scrollAmount = direction === 'left' ? -el.clientWidth / 2 : el.clientWidth / 2;
        el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
          {t('contact_title')}
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
          {t('contact_form_select')}
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative group mb-6">
            <div 
                className="glowing-border bg-gray-500/10 backdrop-blur-xl p-2 rounded-xl border border-white/20 overflow-hidden transition-shadow duration-300 hover:shadow-xl hover:shadow-green-600/40"
            >
                <div 
                    ref={scrollContainerRef}
                    className="flex items-center space-x-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                    {formTypes.map((formType) => (
                        <button
                            key={formType}
                            onClick={() => setSearchParams({ form: formType })}
                            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-300 whitespace-nowrap ${
                                activeForm === formType
                                    ? 'bg-red-600 text-white shadow-md'
                                    : 'text-gray-200 hover:bg-white/10'
                            }`}
                        >
                            {t(formType)}
                        </button>
                    ))}
                </div>
            </div>
            
            <button 
                onClick={() => handleScroll('left')}
                aria-label="Scroll left"
                className={`absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-red-600/80 transition-all duration-300 z-10 ${showLeftArrow ? 'opacity-0 group-hover:opacity-100' : 'opacity-0 pointer-events-none'}`}
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button 
                onClick={() => handleScroll('right')}
                aria-label="Scroll right"
                className={`absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-gray-800/80 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-red-600/80 transition-all duration-300 z-10 ${showRightArrow ? 'opacity-0 group-hover:opacity-100' : 'opacity-0 pointer-events-none'}`}
           >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </button>
        </div>
        
        <div className="glowing-border bg-gray-800 p-8 rounded-lg transition-shadow duration-300 hover:shadow-xl hover:shadow-green-600/40">
            <ContactFormSelector activeForm={activeForm} />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;