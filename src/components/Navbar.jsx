import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
    const { language, toggleLanguage, t } = useLanguage();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);

        // Initial theme setup
        document.documentElement.setAttribute('data-theme', theme);

        return () => window.removeEventListener('scroll', handleScroll);
    }, [theme]);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container flex justify-between items-center">
                <div className="logo">
                    <Link to="/">{t('SewaSahayak', 'सेवा सहायक')}</Link>
                </div>
                <div className="nav-links">
                    <NavLink to="/" end>{t('Home', 'होम')}</NavLink>
                </div>
                <div className="nav-actions">
                    <button
                        className="lang-toggle btn-glass"
                        onClick={toggleLanguage}
                        aria-label="Toggle Language"
                    >
                        {language === 'en' ? '🇮🇳 Hindi' : '🇬🇧 English'}
                    </button>
                    <button
                        className="theme-toggle btn-glass"
                        onClick={toggleTheme}
                        aria-label="Toggle Night Mode"
                    >
                        {theme === 'dark' ? t('🌙 Night Mode: ON', '🌙 नाइट मोड: चालू') : t('☀️ Night Mode: OFF', '☀️ नाइट मोड: बंद')}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
