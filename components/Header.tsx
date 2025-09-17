import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { useTranslations } from '../contexts/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';

const Header: React.FC = () => {
  const { t } = useTranslations();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const navLinkClasses = ({ isActive }: { isActive: boolean }): string =>
    `px-4 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
      isActive
        ? 'bg-red-600 text-white shadow-lg'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;
    
  const mobileNavLinkClasses = ({ isActive }: { isActive: boolean }): string =>
    `block px-4 py-3 rounded-md text-base font-medium transition-colors duration-300 text-center ${
      isActive
        ? 'bg-red-600 text-white shadow-lg'
        : 'text-gray-300 hover:bg-gray-700 hover:text-white'
    }`;

  return (
    <>
      <header className="bg-gray-900 bg-opacity-80 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-red-500/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
               <NavLink to="/" className="text-2xl font-bold">
                <span className="text-white">Hut</span>
                <span className="text-red-400"> Services</span>
              </NavLink>
            </div>
            <div className="hidden md:block">
              <nav className="ml-10 flex items-baseline space-x-4">
                <NavLink to="/" className={navLinkClasses}>
                  {t('nav_home')}
                </NavLink>
                <NavLink to="/services" className={navLinkClasses}>
                  {t('nav_services')}
                </NavLink>
                <NavLink to="/financing" className={navLinkClasses}>
                  {t('nav_financing')}
                </NavLink>
                 <NavLink to="/work" className={navLinkClasses}>
                  {t('nav_work')}
                </NavLink>
                <NavLink to="/about" className={navLinkClasses}>
                  {t('nav_about')}
                </NavLink>
                <NavLink to="/contact" className={navLinkClasses}>
                  {t('nav_contact')}
                </NavLink>
              </nav>
            </div>
             <div className="flex items-center">
              <LanguageSwitcher />
               <div className="md:hidden ml-4">
                 <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  type="button"
                  className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white"
                  aria-controls="mobile-menu"
                  aria-expanded={isMobileMenuOpen}
                >
                  <span className="sr-only">Open main menu</span>
                  {isMobileMenuOpen ? (
                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  ) : (
                    <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-gray-900 bg-opacity-95 z-40" id="mobile-menu">
            <div className="flex flex-col items-center justify-center h-full">
                <nav className="px-2 pt-2 pb-3 space-y-4 sm:px-3 w-full max-w-xs">
                    <NavLink to="/" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_home')}
                    </NavLink>
                    <NavLink to="/services" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_services')}
                    </NavLink>
                    <NavLink to="/financing" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_financing')}
                    </NavLink>
                    <NavLink to="/work" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_work')}
                    </NavLink>
                    <NavLink to="/about" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_about')}
                    </NavLink>
                    <NavLink to="/contact" className={mobileNavLinkClasses} onClick={() => setIsMobileMenuOpen(false)}>
                        {t('nav_contact')}
                    </NavLink>
                </nav>
            </div>
        </div>
      )}
    </>
  );
};

export default Header;