import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import { HeroSlide, ServiceFormType } from '../types';
import DynamicHero from '../components/DynamicHero';

const servicesSlides: HeroSlide[] = [
  {
    id: 'registration',
    image: '/images/Rejestracja  Firmy .jpg',
    subtitleKey: 'services_hero_slide_1_subtitle',
    titleKey: 'services_hero_slide_1_title',
    descriptionKey: 'services_hero_slide_1_desc',
  },
  {
    id: 'administration',
    image: '/images/Administracja.jpg',
    subtitleKey: 'services_hero_slide_2_subtitle',
    titleKey: 'services_hero_slide_2_title',
    descriptionKey: 'services_hero_slide_2_desc',
  },
  {
    id: 'vat',
    image: '/images/Deklaracie VAT.jpg',
    subtitleKey: 'services_hero_slide_3_subtitle',
    titleKey: 'services_hero_slide_3_title',
    descriptionKey: 'services_hero_slide_3_desc',
  },
  {
    id: 'annual',
    image: '/images/Rozliczenie Roczne .jpg',
    subtitleKey: 'services_hero_slide_4_subtitle',
    titleKey: 'services_hero_slide_4_title',
    descriptionKey: 'services_hero_slide_4_desc',
  },
];


interface ServiceCardProps {
  image: string;
  title: string;
  description: string;
  linkTo: ServiceFormType;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ image, title, description, linkTo }) => {
  const { t } = useTranslations();
  return (
    <div className="glowing-border bg-gray-800 rounded-lg border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 flex flex-col hover:shadow-xl hover:shadow-green-600/40 group overflow-hidden">
      <div className="h-72 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 ease-in-out"/>
      </div>
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-semibold mb-4 group-hover:text-green-400 transition-colors">{title}</h3>
        <p className="text-gray-400 flex-grow mb-6">{description}</p>
        <Link
          to={`/contact?form=${linkTo}`}
          className="mt-auto self-start bg-red-600 text-white font-bold py-2 px-6 rounded-full group-hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-red-500/30"
        >
          {t('service_button')}
        </Link>
      </div>
    </div>
  );
};

const ServicesPage: React.FC = () => {
  const { t } = useTranslations();

  const services = [
    { id: 'reg', type: ServiceFormType.Registration, image: '/images/Rejestracja firmy (ZZP  BV).jpg' },
  { id: 'admin', type: ServiceFormType.Administration, image: '/images/administracja-miesieczna-kwartalna.jpg' },
    { id: 'vat', type: ServiceFormType.VAT, image: '/images/Deklaracja VAT (BTW-aangifte).jpg' },
  { id: 'annual', type: ServiceFormType.Annual, image: '/images/rozliczenie-roczne.jpg' },
    { id: 'payroll', type: ServiceFormType.Payroll, image: '/images/Kadry i płace (Salarisadministratie).jpg' },
    { id: 'consult', type: ServiceFormType.Consultation, image: '/images/Konsultacja podatkowa i biznesowa.jpg' },
    { id: 'audit', type: ServiceFormType.Audit, image: '/images/Kontrola i korekta księgowości.jpg' },
    { id: 'callback', type: ServiceFormType.Callback, image: '/images/Prośba o telefon  Szybki kontakt.jpg' },
    { id: 'express_post', type: ServiceFormType.ExpressPost, image: '/images/Express Post Service – Na terenie Holandii.jpg' },
  ];

  return (
    <div>
        <DynamicHero slides={servicesSlides} />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
                {t('services_title')}
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                {t('about_who_we_are_desc')}
                </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {services.map(service => (
              <ServiceCard
                key={service.id}
                image={service.image}
                title={t(`service_${service.id}_title`).replace(/\s*\/\s*/g, ' ')}
                description={t(`service_${service.id}_desc`).replace(/\s*\/\s*/g, ' ')}
                linkTo={service.type}
              />
                ))}
            </div>
        </div>
    </div>
  );
};

export default ServicesPage;