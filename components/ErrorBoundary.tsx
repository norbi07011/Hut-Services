import React, { Component, ErrorInfo, ReactNode } from 'react';
import { useTranslations } from '../contexts/LanguageContext';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// FallbackComponent needs to be a function component to use hooks
const FallbackComponent: React.FC = () => {
    const { t } = useTranslations();

    const handleReload = () => {
        window.location.reload();
    };

    return (
        <div className="flex flex-col items-center justify-center h-[calc(100vh-128px)] bg-gray-900 text-white p-4 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h1 className="text-3xl font-bold text-red-500 mb-2">{t('error_boundary_title')}</h1>
            <p className="text-gray-300 mb-6 max-w-md">{t('error_boundary_message')}</p>
            <button
                onClick={handleReload}
                className="bg-red-600 text-white font-bold py-2 px-6 rounded-full hover:bg-red-700 transition-transform transform hover:scale-105 duration-300 shadow-lg shadow-red-500/30"
            >
                {t('error_boundary_button')}
            </button>
        </div>
    );
};


class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // You can also log the error to an error reporting service
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      // The use of a separate component for the fallback UI is necessary
      // because hooks (like useTranslations) can only be called from function components.
      return <FallbackComponent />;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;