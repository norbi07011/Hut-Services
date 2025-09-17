import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FinancingPage from './pages/FinancingPage';
// FIX: Changed import of WorkPage to a default import to resolve module export error.
import WorkPage from './pages/WorkPage';
import ErrorBoundary from './components/ErrorBoundary';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <HashRouter>
        <div className="bg-gray-900 text-white min-h-screen font-sans">
          <Header />
          <main>
            <ErrorBoundary>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/financing" element={<FinancingPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/work" element={<WorkPage />} />
              </Routes>
            </ErrorBoundary>
          </main>
          <Footer />
        </div>
      </HashRouter>
    </LanguageProvider>
  );
};

// FIX: Corrected the incomplete export statement to provide a default export for the App component.
export default App;