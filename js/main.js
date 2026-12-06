"use strict";

/**
 * Main JavaScript file for SOFT-NAIL-STUDIO
 * Contains:
 * - Current year functionality for footer
 * - Smooth scrolling for navigation
 * - Interactive elements
 * - Scroll reveal animations
 */

// Document ready handler
;(function() {
    // Set current year in footer
    const currentYearElement = document.getElementById('current-year');
    if (currentYearElement) {
        currentYearElement.textContent = new Date().getFullYear();
    }
    
    // Smooth scrolling for footer navigation
    const footerLinks = document.querySelectorAll('.footer__link, .footer__button');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Back to top functionality
    const backToTop = document.querySelector('.footer__back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Hero button functionality
    const heroButton = document.querySelector('.hero__button');
    if (heroButton) {
        heroButton.addEventListener('click', function() {
            const contactsSection = document.getElementById('contacts');
            if (contactsSection) {
                contactsSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }
    
    // Scroll Reveal Animation with IntersectionObserver
    const initScrollReveal = () => {
        // Elements to animate
        const revealElements = [
            document.querySelector('.about'),
            document.querySelector('.works'),
            document.querySelector('.services'),
            document.querySelector('.contacts'),
            document.querySelector('.footer')
        ].filter(Boolean);
        
        // Portfolio items for sequential animation
        const portfolioItems = document.querySelectorAll('.works__item');
        portfolioItems.forEach(item => {
            revealElements.push(item);
        });
        
        // Services items for sequential animation
        const serviceItems = document.querySelectorAll('.services__item');
        serviceItems.forEach(item => {
            revealElements.push(item);
        });
        
        // Add reveal class to all elements (for fallback)
        revealElements.forEach(element => {
            element.classList.add('reveal');
        });
        
        // Check if IntersectionObserver is supported
        if (!('IntersectionObserver' in window)) {
            // Fallback: show all elements immediately
            revealElements.forEach(element => {
                element.classList.add('is-visible');
            });
            return;
        }
        
        // Configure IntersectionObserver
        const observerOptions = {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Stop observing after animation triggers
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Start observing all reveal elements
        revealElements.forEach(element => {
            observer.observe(element);
        });
    };
    
    // Initialize scroll reveal when DOM is loaded
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initScrollReveal);
    } else {
        initScrollReveal();
    }
})();
