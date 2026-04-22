import React, { useState, useEffect } from 'react';
import './VerticalNav.css';

const sections = [
    { id: 'hero', label: 'Home' },
    { id: 'introduction', label: 'Career' },
    { id: 'services', label: 'AI & Data Services' },
    { id: 'portfolio', label: 'Industry Solutions' },
    { id: 'philosophy', label: 'Precision Advantage' },
    { id: 'ai-driven-energy', label: 'Partner with us' },
];

const VerticalNav = () => {
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        // Use Intersection Observer for better scroll detection
        const observerOptions = {
            root: null,
            rootMargin: '-50% 0px -50% 0px', // Trigger when section is at center
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // Observe all sections
        sections.forEach((section) => {
            const element = document.getElementById(section.id);
            if (element) {
                observer.observe(element);
            }
        });

        return () => {
            sections.forEach((section) => {
                const element = document.getElementById(section.id);
                if (element) {
                    observer.unobserve(element);
                }
            });
        };
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="vertical-nav-container mobile-hide">
            <div className="nav-dots">
                {sections.map((section) => (
                    <div
                        key={section.id}
                        className={`nav-dot-wrapper ${activeSection === section.id ? 'active' : ''}`}
                        onClick={() => scrollToSection(section.id)}
                        onMouseEnter={() => scrollToSection(section.id)}
                    >
                        <div className="nav-dot"></div>
                        <span className="dot-label">{section.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default VerticalNav;
