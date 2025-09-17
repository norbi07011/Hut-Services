import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import TestimonialCard from '../components/TestimonialCard';
import DynamicHero from '../components/DynamicHero';
import { HeroSlide, ServiceFormType } from '../types';

const homeSlides: HeroSlide[] = [
  {
    id: 'automation',
    image: '/images/automatyzacja.jpg',
    subtitleKey: 'home_hero_slide_1_subtitle',
    titleKey: 'home_hero_slide_1_title',
    descriptionKey: 'home_hero_slide_1_desc',
  },
  {
    id: 'multilingual',
    image: '/images/Wielojęzyczna.jpg',
    subtitleKey: 'home_hero_slide_2_subtitle',
    titleKey: 'home_hero_slide_2_title',
    descriptionKey: 'home_hero_slide_2_desc',
  },
  {
    id: 'transparency',
    image: '/images/transparentnosc.jpg',
    subtitleKey: 'home_hero_slide_3_subtitle',
    titleKey: 'home_hero_slide_3_title',
    descriptionKey: 'home_hero_slide_3_desc',
  },
  {
    id: 'secure',
    image: '/images/bezpieczne.jpg',
    subtitleKey: 'home_hero_slide_4_subtitle',
    titleKey: 'home_hero_slide_4_title',
    descriptionKey: 'home_hero_slide_4_desc',
  },
];

const testimonials = [
  { id: 1, quoteKey: 'home_testimonial_1', authorKey: 'home_testimonial_1_author', authorTitleKey: 'home_testimonial_1_author_title' },
  { id: 2, quoteKey: 'home_testimonial_2', authorKey: 'home_testimonial_2_author', authorTitleKey: 'home_testimonial_2_author_title' },
  { id: 3, quoteKey: 'home_testimonial_3', authorKey: 'home_testimonial_3_author', authorTitleKey: 'home_testimonial_3_author_title' },
  { id: 4, quoteKey: 'home_testimonial_4', authorKey: 'home_testimonial_4_author', authorTitleKey: 'home_testimonial_4_author_title' },
  { id: 5, quoteKey: 'home_testimonial_5', authorKey: 'home_testimonial_5_author', authorTitleKey: 'home_testimonial_5_author_title' },
];

const blogPosts = [
  {
    id: 1,
    image: '/images/Podatki.png',
    categoryKey: 'home_blog_1_category',
    titleKey: 'home_blog_1_title',
    excerptKey: 'home_blog_1_excerpt',
    link: 'https://nlbalance.nl/aktualnosci/'
  },
  {
    id: 2,
    image: '/images/Porady Biznesowe.png',
    categoryKey: 'home_blog_2_category',
    titleKey: 'home_blog_2_title',
    excerptKey: 'home_blog_2_excerpt',
    link: 'https://wasylowadvies.nl/blog/'
  },
  {
    id: 3,
    image: '/images/Automatyzacja.png',
    categoryKey: 'home_blog_3_category',
    titleKey: 'home_blog_3_title',
    excerptKey: 'home_blog_3_excerpt',
    link: 'https://www.accountancyvanmorgen.nl/'
  },
];

// FIX: Added HomePage component definition and default export to resolve module export error.
const HomePage: React.FC = () => {
  const { t } = useTranslations();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const nextTestimonial = useCallback(() => {
    setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
  }, []);

  const prevTestimonial = useCallback(() => {
    setCurrentTestimonial(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(nextTestimonial, 7000);
    return () => clearInterval(timer);
  }, [nextTestimonial]);
  
  const services = [
    { id: 'admin', type: ServiceFormType.Administration, image: '/images/administracja-miesieczna-kwartalna.jpg' },
    { id: 'vat', type: ServiceFormType.VAT, image: '/images/Deklaracja VAT (BTW-aangifte).jpg' },
    { id: 'annual', type: ServiceFormType.Annual, image: '/images/rozliczenie-roczne.jpg' },
    { id: 'payroll', type: ServiceFormType.Payroll, image: '/images/Kadry i płace (Salarisadministratie).jpg' },
    { id: 'consult', type: ServiceFormType.Consultation, image: '/images/Konsultacja podatkowa i biznesowa.jpg' },
    { id: 'express_post', type: ServiceFormType.ExpressPost, image: '/images/Express Post Service – Na terenie Holandii.jpg' },
  ];

  return (
    <div className="space-y-24 md:space-y-32">
        <DynamicHero slides={homeSlides} />
        
        {/* Main call to action */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 text-center -mt-16 md:-mt-20">
            <div className="glowing-border max-w-4xl mx-auto bg-gray-800/80 backdrop-blur-sm p-8 md:p-12 rounded-lg shadow-2xl hover:shadow-xl hover:shadow-green-600/40 border border-gray-700 transition-shadow duration-300">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight mb-4">{t('home_hero_title')}</h1>
                <Link to="/services" className="inline-block bg-red-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-600 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30">
                    {t('home_hero_button')}
                </Link>
            </div>
        </section>

        {/* Why Us section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('home_why_us_title')}</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="glowing-border bg-gray-800 p-6 rounded-lg text-center border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-green-600/40">
                        <h3 className="text-xl font-semibold mb-2 text-red-400">{t(`home_why_us_${i}_title`)}</h3>
                        <p className="text-gray-400">{t(`home_why_us_${i}_desc`)}</p>
                    </div>
                ))}
            </div>
        </section>

        {/* Offer section */}
        <section className="bg-gray-800/50 py-20">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('home_offer_title')}</h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map(service => (
                        <Link to={`/services`} key={service.id} className="block group glowing-border bg-gray-800 rounded-lg overflow-hidden border border-gray-700 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-green-600/40 hover:border-green-500">
              <div className="h-72 overflow-hidden">
                <img src={service.image} alt={t(`home_offer_${service.id}`)} className="w-full h-full object-cover transition-transform duration-500" />
              </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold mb-2 group-hover:text-green-400 transition-colors">{t(`home_offer_${service.id}`)}</h3>
                                <div className="text-red-400 font-semibold group-hover:text-green-400 transition-colors">{t('home_offer_button')} &rarr;</div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>

        {/* Testimonials section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('home_testimonials_title')}</h2>
            <div className="relative max-w-3xl mx-auto">
                <div className="overflow-hidden relative h-72 md:h-64">
                {testimonials.map((testimonial, index) => (
                    <div key={testimonial.id} className={`absolute w-full h-full transition-opacity duration-700 ease-in-out ${index === currentTestimonial ? 'opacity-100' : 'opacity-0'}`}>
                        <TestimonialCard
                            quote={t(testimonial.quoteKey)}
                            author={t(testimonial.authorKey)}
                            authorTitle={t(testimonial.authorTitleKey)}
                        />
                    </div>
                ))}
                </div>
                <button onClick={prevTestimonial} aria-label="Previous testimonial" className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 hover:bg-red-600 text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button>
                <button onClick={nextTestimonial} aria-label="Next testimonial" className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 p-2 rounded-full bg-gray-800 hover:bg-red-600 text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button>
            </div>
        </section>

        {/* Blog section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">{t('home_blog_title')}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                {blogPosts.map(post => (
                    <a href={post.link} target="_blank" rel="noopener noreferrer" key={post.id} className="block group glowing-border bg-gray-800 rounded-lg overflow-hidden border border-gray-700 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-green-600/40 hover:border-green-500">
                        <div className="h-48 overflow-hidden">
                            <img src={post.image} alt={t(post.titleKey)} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div className="p-6">
                            <p className="text-red-400 text-sm font-semibold mb-2">{t(post.categoryKey)}</p>
                            <h3 className="text-lg font-semibold mb-3 group-hover:text-green-400 transition-colors">{t(post.titleKey)}</h3>
                            <p className="text-gray-400 text-sm mb-4">{t(post.excerptKey)}</p>
                            <div className="text-red-400 font-semibold group-hover:text-green-400 transition-colors">{t('home_blog_read_more')} &rarr;</div>
                        </div>
                    </a>
                ))}
            </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glowing-border bg-gradient-to-r from-red-600/80 to-red-800/80 text-white rounded-lg p-12 text-center hover:shadow-xl hover:shadow-green-600/40 transition-shadow duration-300">
                <h2 className="text-3xl font-bold mb-4">{t('home_cta_title')}</h2>
                <Link to="/contact" className="inline-block bg-white text-red-600 font-bold py-3 px-8 rounded-full text-lg hover:bg-gray-200 transition-transform transform hover:scale-105 duration-300 shadow-lg">
                    {t('home_cta_button')}
                </Link>
            </div>
        </section>
    </div>
  );
};

export default HomePage;
