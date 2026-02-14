import { Outlet, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../context/ThemeContext';
import { Sun, Moon, Globe, ShoppingCart } from 'lucide-react';

export default function Layout() {
    const { t, i18n } = useTranslation();
    const { theme, toggleTheme } = useTheme();

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
    };

    return (
        <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col transition-colors duration-200">
            <header className="border-b border-gray-200 dark:border-gray-800 p-4 sticky top-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50">
                <div className="container mx-auto flex justify-between items-center">
                    <Link to="/" className="font-bold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                        AI PC Builder
                    </Link>

                    <nav className="flex items-center space-x-6">
                        <Link to="/" className="hover:text-blue-500 transition-colors font-medium">{t('home')}</Link>
                        <Link to="/builder" className="hover:text-blue-500 transition-colors font-medium">{t('builder')}</Link>
                        <Link to="/cart" className="relative hover:text-blue-500 transition-colors group">
                            <ShoppingCart className="w-6 h-6" />
                            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                        </Link>

                        <div className="flex items-center space-x-2 border-l border-gray-300 dark:border-gray-700 pl-4">
                            {/* Language Switcher */}
                            <div className="relative group">
                                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    <Globe className="w-5 h-5" />
                                </button>
                                <div className="absolute right-0 mt-2 w-32 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hidden group-hover:block border border-gray-100 dark:border-gray-700">
                                    <button onClick={() => changeLanguage('en')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">English</button>
                                    <button onClick={() => changeLanguage('ru')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">Русский</button>
                                    <button onClick={() => changeLanguage('uz')} className="block w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 text-sm">O'zbek</button>
                                </div>
                            </div>

                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                                aria-label="Toggle Theme"
                            >
                                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                            </button>

                            <Link to="/login" className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
                                {t('login')}
                            </Link>
                        </div>
                    </nav>
                </div>
            </header>

            <main className="flex-grow container mx-auto p-4">
                <Outlet />
            </main>

            <footer className="border-t border-gray-200 dark:border-gray-800 p-4 text-center text-sm text-gray-500">
                © 2024 AI PC Builder. All rights reserved.
            </footer>
        </div>
    );
}
