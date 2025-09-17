import React from 'react';
import { useTranslations } from '../contexts/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useTranslations();
  return (
    <footer className="bg-gray-900 border-t border-red-500/20 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-gray-400">
        <p>{t('footer_text')}</p>
      </div>
    </footer>
  );
};

export default Footer;