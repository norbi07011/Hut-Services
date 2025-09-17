import React, { useState, useEffect, useRef } from 'react';
import { useTranslations } from '../contexts/LanguageContext';
import { HeroSlide } from '../types';

interface DynamicHeroProps {
    slides: HeroSlide[];
}

const DynamicHero: React.FC<DynamicHeroProps> = ({ slides }) => {
    const { t } = useTranslations();
    const [currentIndex, setCurrentIndex] = useState(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const resetTimeout = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
    }

    useEffect(() => {
        resetTimeout();
        timeoutRef.current = setTimeout(
            () =>
                setCurrentIndex((prevIndex) =>
                    prevIndex === slides.length - 1 ? 0 : prevIndex + 1
                ),
            5000 
        );

        return () => {
            resetTimeout();
        };
    }, [currentIndex, slides.length]);

    const handleNavClick = (newIndex: number) => {
        if (newIndex < 0) {
            newIndex = slides.length - 1;
        } else if (newIndex >= slides.length) {
            newIndex = 0;
        }
        setCurrentIndex(newIndex);
    };

    const currentSlide = slides[currentIndex];

    return (
        <section className="relative w-full h-[80vh] md:h-[90vh] overflow-hidden bg-gray-900">
            {/* Background Images */}
            {slides.map((slide, index) => (
                <img
                    key={slide.id}
                    src={slide.image}
                    alt={t(slide.titleKey)}
                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${
                        index === currentIndex ? 'opacity-30 kenburns-active' : 'opacity-0'
                    }`}
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>

            <div className="relative h-full flex flex-col justify-end container mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-16">
                {/* Text Content */}
                <div className="w-full md:w-3/5 lg:w-1/2 mb-8 md:mb-12" key={currentSlide.id}>
                    <p className="text-red-400 font-bold mb-2 text-lg fade-in" style={{ animationDelay: '200ms', animationDuration: '800ms' }}>
                        {t(currentSlide.subtitleKey)}
                    </p>
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4 text-white fade-in" style={{ animationDelay: '400ms', animationDuration: '800ms' }}>
                        {t(currentSlide.titleKey)}
                    </h1>
                    <p className="text-gray-300 text-base md:text-lg fade-in" style={{ animationDelay: '600ms', animationDuration: '800ms' }}>
                        {t(currentSlide.descriptionKey)}
                    </p>
                </div>

                {/* Carousel */}
                <div className="flex items-center space-x-4">
                    {/* Navigation */}
                    <div className="hidden md:flex items-center space-x-2">
                        <button onClick={() => handleNavClick(currentIndex - 1)} className="w-10 h-10 rounded-full border border-gray-600 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        <button onClick={() => handleNavClick(currentIndex + 1)} className="w-10 h-10 rounded-full border border-gray-600 text-gray-400 hover:bg-gray-800 hover:text-white transition-colors flex items-center justify-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                        </button>
                    </div>

                    {/* Counter */}
                    <div className="text-2xl font-bold text-white">
                        <span className="text-red-400">0{currentIndex + 1}</span>
                        <span className="text-gray-600">/0{slides.length}</span>
                    </div>
                    
                    {/* Thumbnails */}
                    <div className="flex-1 overflow-hidden">
                        <div className="flex items-center space-x-4 transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * (160 + 16)}px)` }}>
                            {slides.map((slide, index) => (
                                <div
                                    key={slide.id}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`relative w-40 h-24 rounded-lg overflow-hidden cursor-pointer flex-shrink-0 transition-all duration-300 border-2 ${
                                        index === currentIndex ? 'border-red-600 shadow-lg shadow-red-500/30' : 'border-transparent'
                                    }`}
                                >
                                    <img src={slide.image} alt={t(slide.titleKey)} className="w-full h-full object-cover" />
                                    <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${index === currentIndex ? 'opacity-30' : 'opacity-60 hover:opacity-40'}`}></div>
                                    <h3 className="absolute bottom-2 left-2 text-white text-sm font-bold">{t(slide.titleKey)}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DynamicHero;