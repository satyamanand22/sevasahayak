import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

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
                    <a href="#home">SewaSahayak</a>
                </div>
                <div className="nav-actions">
                    <button
                        className="theme-toggle btn-glass"
                        onClick={toggleTheme}
                        aria-label="Toggle Night Mode"
                    >
                        {theme === 'dark' ? '🌙 Night Mode: ON' : '☀️ Night Mode: OFF'}
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
