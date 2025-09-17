import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import { HeroSlide, ServiceFormType } from '../types';
import DynamicHero from '../components/DynamicHero';

const financingSlides: HeroSlide[] = [
    {
        id: 'financing',
        image: '/images/Maksymalizuj swoje świadczenia.jpg',
        subtitleKey: 'financing_hero_slide_1_subtitle',
        titleKey: 'financing_hero_slide_1_title',
        descriptionKey: 'financing_hero_slide_1_desc',
    },
];

const financingCardsData = [
    {
        id: 'zorg',
        titleKey: 'financing_card_zorg_title',
        descriptionKey: 'financing_card_zorg_desc',
        image: '/images/Zorgtoeslag.jpg',
    },
    {
        id: 'huur',
        titleKey: 'financing_card_huur_title',
        descriptionKey: 'financing_card_huur_desc',
        image: '/images/Huurtoeslag.jpg',
    },
    {
        id: 'kinderopvang',
        titleKey: 'financing_card_kinderopvang_title',
        descriptionKey: 'financing_card_kinderopvang_desc',
        image: '/images/Kinderopvangtoeslag.jpg',
    },
    {
        id: 'kindgebonden',
        titleKey: 'financing_card_kindgebonden_title',
        descriptionKey: 'financing_card_kindgebonden_desc',
        image: '/images/Kindgebonden budget.jpg',
    },
];

interface FinancingCardProps {
  image: string;
  title: string;
  description: string;
}

const FinancingCard: React.FC<FinancingCardProps> = ({ image, title, description }) => {
    return (
        <div className="glowing-border bg-gray-800 rounded-lg border border-gray-700 hover:border-green-500 transition-all duration-300 transform hover:-translate-y-2 flex flex-col text-center hover:shadow-xl hover:shadow-green-600/40 group overflow-hidden">
            <div className="h-48 overflow-hidden">
                <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
                 <h3 className="text-xl font-semibold mb-3 group-hover:text-green-400 transition-colors">{title}</h3>
                 <p className="text-gray-400 flex-grow">{description}</p>
            </div>
        </div>
    );
};

const FinancingPage: React.FC = () => {
    const { t } = useTranslations();

    return (
        <div className="space-y-24 md:space-y-32">
            <DynamicHero slides={financingSlides} />

            <section id="financing-types" className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
                 <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-cyan-300">
                        {t('financing_section_title')}
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-400">
                        {t('financing_section_desc')}
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {financingCardsData.map(card => (
                        <FinancingCard
                            key={card.id}
                            image={card.image}
                            title={t(card.titleKey)}
                            description={t(card.descriptionKey)}
                        />
                    ))}
                </div>
            </section>

            <section className="text-center container mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('financing_cta_title')}</h2>
                <Link
                    to={`/contact?form=${ServiceFormType.Financing}`}
                    className="inline-block bg-red-500 text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-red-600 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30"
                >
                    {t('financing_cta_button')}
                </Link>
            </section>
        </div>
    );
};

export default FinancingPage;
