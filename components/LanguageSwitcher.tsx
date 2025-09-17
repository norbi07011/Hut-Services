import React, { useState, useRef, useEffect } from 'react';
import { useTranslations } from '../contexts/LanguageContext';
import { Language, LanguageLabels } from '../types';

const FlagIcon: React.FC<{ lang: Language }> = ({ lang }) => {
  const getFlagUrl = (lang: Language) => `https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.5.0/flags/4x3/${getCountryCode(lang)}.svg`;

  const getCountryCode = (lang: Language): string => {
    switch(lang) {
      case Language.EN: return 'gb';
      case Language.NL: return 'nl';
      case Language.TR: return 'tr';
      case Language.PL: return 'pl';
      case Language.BG: return 'bg';
      case Language.AR: return 'sa';
      case Language.DE: return 'de';
      case Language.HU: return 'hu';
      case Language.FR: return 'fr';
      default: return 'eu';
    }
  };

  return <img src={getFlagUrl(lang)} alt={lang} className="w-5 h-5 rounded-sm object-cover" />;
};

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useTranslations();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const languages = Object.values(Language);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-3 py-2 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors"
      >
        <FlagIcon lang={language} />
        <span className="text-white font-medium text-sm">{LanguageLabels[language]}</span>
        <svg className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </button>

      {isOpen && (
        <div className="absolute end-0 mt-2 w-40 bg-gray-800 rounded-md shadow-lg z-20 border border-gray-700">
          <ul className="py-1">
            {languages.map((lang) => (
              <li key={lang}>
                <button
                  onClick={() => handleLanguageChange(lang)}
                  className="w-full text-start flex items-center space-x-3 px-4 py-2 text-sm text-gray-300 hover:bg-red-600 hover:text-white transition-colors"
                >
                  <FlagIcon lang={lang} />
                  <span>{LanguageLabels[lang]}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;