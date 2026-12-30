import React, { useState, useEffect } from 'react';
import ResumeDownload from './ResumeDownload';

const NAV_ITEMS = [
    { label: 'About Me', sectionId: 'about', hoverColor: '#00ff88' },
    { label: 'Skills', sectionId: 'skills', hoverColor: '#0088ff' },
    { label: 'Projects', sectionId: 'projects', hoverColor: '#9b51e0' },
    { label: 'Certifications', sectionId: 'certifications', hoverColor: '#f2c94c' },
    { label: 'Achievements', sectionId: 'achievements', hoverColor: '#1ccbbc' },
    { label: 'Education', sectionId: 'education', hoverColor: '#ff4b4b' },
    { label: 'Contact', sectionId: 'contact', hoverColor: '#ff8cba' }
];

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);

            const scrollPosition = window.scrollY + 180;
            let current = '';
            for (const item of NAV_ITEMS) {
                const el = document.getElementById(item.sectionId);
                if (el && el.offsetTop <= scrollPosition) {
                    current = item.sectionId;
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavigation = (sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
            <button
                type="button"
                className="site-logo"
                aria-label="Scroll to top"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                VK
            </button>

            <div className="site-header-actions">
                <nav className="site-nav" aria-label="Primary navigation">
                    {NAV_ITEMS.map((item) => (
                        <button
                            key={item.sectionId}
                            type="button"
                            onClick={() => handleNavigation(item.sectionId)}
                            className={`site-nav-btn ${activeSection === item.sectionId ? 'is-active' : ''}`}
                            style={{ '--hover-color': item.hoverColor }}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="contact-cta">
                    <ResumeDownload />
                </div>
            </div>
        </header>
    );
};

export default Header;
