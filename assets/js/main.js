/**
 * Futuristic Ruby on Rails Developer Portfolio
 * Interactive JavaScript functionality
 */

(function() {
    'use strict';

    // Configuration
    const CONFIG = {
        loadingDuration: 2000,
        animationSpeed: 300,
        scrollOffset: 70,
        particleCount: 50,
        counterSpeed: 2000,
    };

    // State management
    const State = {
        isLoading: true,
        currentSection: 'home',
        scrollDirection: 'down',
        lastScrollY: 0,
        intersectionObserver: null,
        particles: [],
    };

    // DOM Elements
    const Elements = {
        loadingScreen: null,
        navbar: null,
        navToggle: null,
        navMenu: null,
        navLinks: null,
        heroParticles: null,
        statNumbers: null,
        skillBars: null,
        contactForm: null,
        sections: null,
    };

    /**
     * Initialize the application
     */
    function init() {
        cacheElements();
        initLoadingScreen();
        initNavigation();
        initScrollEffects();
        initParticles();
        initAnimations();
        initCounters();
        initContactForm();
        initKeyboardNavigation();
        
        console.log('🚀 Portfolio initialized successfully!');
    }

    /**
     * Cache DOM elements for better performance
     */
    function cacheElements() {
        Elements.loadingScreen = document.getElementById('loading-screen');
        Elements.navbar = document.getElementById('navbar');
        Elements.navToggle = document.getElementById('nav-toggle');
        Elements.navMenu = document.getElementById('nav-menu');
        Elements.navLinks = document.querySelectorAll('.nav-link');
        Elements.heroParticles = document.getElementById('hero-particles');
        Elements.statNumbers = document.querySelectorAll('.stat-number');
        Elements.skillBars = document.querySelectorAll('.skill-progress');
        Elements.contactForm = document.getElementById('contact-form');
        Elements.sections = document.querySelectorAll('section[id]');
    }

    /**
     * Initialize loading screen
     */
    function initLoadingScreen() {
        if (!Elements.loadingScreen) return;

        setTimeout(() => {
            Elements.loadingScreen.classList.add('hidden');
            State.isLoading = false;
            
            // Trigger initial animations
            setTimeout(() => {
                triggerScrollAnimations();
            }, 500);
        }, CONFIG.loadingDuration);
    }

    /**
     * Initialize navigation functionality
     */
    function initNavigation() {
        if (!Elements.navbar) return;

        // Mobile menu toggle
        if (Elements.navToggle && Elements.navMenu) {
            Elements.navToggle.addEventListener('click', toggleMobileMenu);
        }

        // Navigation links
        Elements.navLinks.forEach(link => {
            link.addEventListener('click', handleNavClick);
        });

        // Scroll-based navbar behavior
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });

        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!Elements.navbar.contains(e.target) && Elements.navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        });
    }

    /**
     * Handle mobile menu toggle
     */
    function toggleMobileMenu() {
        Elements.navToggle.classList.toggle('active');
        Elements.navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = Elements.navMenu.classList.contains('active') ? 'hidden' : '';
    }

    /**
     * Close mobile menu
     */
    function closeMobileMenu() {
        Elements.navToggle.classList.remove('active');
        Elements.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }

    /**
     * Handle navigation link clicks
     */
    function handleNavClick(e) {
        e.preventDefault();
        const target = e.target.getAttribute('href');
        const targetSection = document.querySelector(target);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - CONFIG.scrollOffset;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Update active state
            updateActiveNavLink(target.substring(1));
            
            // Close mobile menu if open
            if (Elements.navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
        }
    }

    /**
     * Handle scroll events
     */
    function handleScroll() {
        const currentScrollY = window.scrollY;
        
        // Determine scroll direction
        State.scrollDirection = currentScrollY > State.lastScrollY ? 'down' : 'up';
        State.lastScrollY = currentScrollY;
        
        // Hide/show navbar based on scroll direction
        if (currentScrollY > 100) {
            if (State.scrollDirection === 'down' && !Elements.navMenu.classList.contains('active')) {
                Elements.navbar.classList.add('hidden');
            } else if (State.scrollDirection === 'up') {
                Elements.navbar.classList.remove('hidden');
            }
        } else {
            Elements.navbar.classList.remove('hidden');
        }
        
        // Update active section
        updateActiveSection();
    }

    /**
     * Update active navigation link
     */
    function updateActiveNavLink(sectionId) {
        Elements.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === sectionId) {
                link.classList.add('active');
            }
        });
        State.currentSection = sectionId;
    }

    /**
     * Update active section based on scroll position
     */
    function updateActiveSection() {
        let current = '';
        
        Elements.sections.forEach(section => {
            const sectionTop = section.offsetTop - CONFIG.scrollOffset - 50;
            const sectionBottom = sectionTop + section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        
        if (current && current !== State.currentSection) {
            updateActiveNavLink(current);
        }
    }

    /**
     * Initialize scroll-based animations
     */
    function initScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        State.intersectionObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Trigger specific animations based on element type
                    if (entry.target.classList.contains('skill-item')) {
                        animateSkillBar(entry.target);
                    }
                    if (entry.target.classList.contains('stat-item')) {
                        animateCounter(entry.target.querySelector('.stat-number'));
                    }
                }
            });
        }, observerOptions);

        // Observe elements for animation
        const animatableElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        animatableElements.forEach(el => State.intersectionObserver.observe(el));
        
        // Add animation classes to elements
        addAnimationClasses();
    }

    /**
     * Add animation classes to elements
     */
    function addAnimationClasses() {
        // About section highlights
        document.querySelectorAll('.highlight-item').forEach((item, index) => {
            item.classList.add('fade-in');
            item.style.animationDelay = `${index * 0.1}s`;
        });

        // Skill categories
        document.querySelectorAll('.skill-category').forEach((category, index) => {
            category.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
            category.style.animationDelay = `${index * 0.2}s`;
        });

        // Project cards
        document.querySelectorAll('.project-card').forEach((card, index) => {
            card.classList.add('fade-in');
            card.style.animationDelay = `${index * 0.15}s`;
        });

        // Timeline items
        document.querySelectorAll('.timeline-item').forEach((item, index) => {
            item.classList.add('fade-in');
            item.style.animationDelay = `${index * 0.2}s`;
        });
    }

    /**
     * Trigger scroll animations manually
     */
    function triggerScrollAnimations() {
        const visibleElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right');
        visibleElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                el.classList.add('visible');
            }
        });
    }

    /**
     * Initialize particle system for hero section
     */
    function initParticles() {
        if (!Elements.heroParticles) return;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        Elements.heroParticles.appendChild(canvas);
        
        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = Elements.heroParticles.offsetWidth;
            canvas.height = Elements.heroParticles.offsetHeight;
        };
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Create particles
        State.particles = [];
        for (let i = 0; i < CONFIG.particleCount; i++) {
            State.particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2,
            });
        }
        
        // Animation loop
        function animateParticles() {
            if (State.isLoading) {
                requestAnimationFrame(animateParticles);
                return;
            }
            
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            State.particles.forEach(particle => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                
                // Wrap around edges
                if (particle.x < 0) particle.x = canvas.width;
                if (particle.x > canvas.width) particle.x = 0;
                if (particle.y < 0) particle.y = canvas.height;
                if (particle.y > canvas.height) particle.y = 0;
                
                // Draw particle
                ctx.save();
                ctx.globalAlpha = particle.opacity;
                ctx.fillStyle = '#00f5ff';
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#00f5ff';
                ctx.beginPath();
                ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            });
            
            // Draw connections
            State.particles.forEach((particle, i) => {
                for (let j = i + 1; j < State.particles.length; j++) {
                    const dx = particle.x - State.particles[j].x;
                    const dy = particle.y - State.particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 100) {
                        ctx.save();
                        ctx.globalAlpha = (100 - distance) / 100 * 0.2;
                        ctx.strokeStyle = '#00f5ff';
                        ctx.lineWidth = 0.5;
                        ctx.beginPath();
                        ctx.moveTo(particle.x, particle.y);
                        ctx.lineTo(State.particles[j].x, State.particles[j].y);
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            });
            
            requestAnimationFrame(animateParticles);
        }
        
        animateParticles();
    }

    /**
     * Initialize counter animations
     */
    function initCounters() {
        // Counters will be animated when they come into view
        // This is handled in the scroll effects observer
    }

    /**
     * Animate counter numbers
     */
    function animateCounter(element) {
        if (!element || element.classList.contains('animated')) return;
        
        element.classList.add('animated');
        const target = parseInt(element.getAttribute('data-target'));
        const duration = CONFIG.counterSpeed;
        const start = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(easeOut * target);
            
            element.textContent = current;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }

    /**
     * Animate skill bars
     */
    function animateSkillBar(skillItem) {
        if (skillItem.classList.contains('animated')) return;
        
        skillItem.classList.add('animated');
        const progressBar = skillItem.querySelector('.skill-progress');
        const level = skillItem.getAttribute('data-level');
        
        if (progressBar) {
            setTimeout(() => {
                progressBar.style.width = level + '%';
            }, 200);
        }
    }

    /**
     * Initialize general animations
     */
    function initAnimations() {
        // Add scroll-triggered animations to elements
        const elements = document.querySelectorAll('.skill-item, .stat-item');
        elements.forEach(el => {
            State.intersectionObserver.observe(el);
        });
    }

    /**
     * Initialize contact form
     */
    function initContactForm() {
        if (!Elements.contactForm) return;
        
        Elements.contactForm.addEventListener('submit', handleFormSubmit);
        
        // Add input focus effects
        const formInputs = Elements.contactForm.querySelectorAll('.form-input');
        formInputs.forEach(input => {
            input.addEventListener('focus', handleInputFocus);
            input.addEventListener('blur', handleInputBlur);
        });
    }

    /**
     * Handle form submission
     */
    function handleFormSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(Elements.contactForm);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.email || !data.message) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!isValidEmail(data.email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Simulate form submission
        const submitButton = Elements.contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;
        
        setTimeout(() => {
            showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
            Elements.contactForm.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    /**
     * Handle input focus
     */
    function handleInputFocus(e) {
        e.target.parentElement.classList.add('focused');
    }

    /**
     * Handle input blur
     */
    function handleInputBlur(e) {
        if (!e.target.value) {
            e.target.parentElement.classList.remove('focused');
        }
    }

    /**
     * Validate email address
     */
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Show notification
     */
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        // Add styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: '#fff',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '400px',
            boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
        });
        
        // Set background color based on type
        const colors = {
            success: '#10b981',
            error: '#ef4444',
            info: '#3b82f6',
        };
        notification.style.background = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // Slide in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }

    /**
     * Initialize keyboard navigation
     */
    function initKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Escape key closes mobile menu
            if (e.key === 'Escape' && Elements.navMenu.classList.contains('active')) {
                closeMobileMenu();
            }
            
            // Arrow keys for section navigation
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                if (e.ctrlKey || e.metaKey) {
                    e.preventDefault();
                    navigateSection(e.key === 'ArrowDown' ? 'next' : 'prev');
                }
            }
        });
    }

    /**
     * Navigate to next/previous section
     */
    function navigateSection(direction) {
        const sectionsArray = Array.from(Elements.sections);
        const currentIndex = sectionsArray.findIndex(section => 
            section.getAttribute('id') === State.currentSection
        );
        
        let targetIndex;
        if (direction === 'next') {
            targetIndex = currentIndex + 1 >= sectionsArray.length ? 0 : currentIndex + 1;
        } else {
            targetIndex = currentIndex - 1 < 0 ? sectionsArray.length - 1 : currentIndex - 1;
        }
        
        const targetSection = sectionsArray[targetIndex];
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - CONFIG.scrollOffset;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    /**
     * Utility function to debounce function calls
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Utility function to throttle function calls
     */
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Handle page visibility changes
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Pause animations when page is not visible
            State.particles.forEach(particle => {
                particle.vx *= 0.1;
                particle.vy *= 0.1;
            });
        } else {
            // Resume animations when page becomes visible
            State.particles.forEach(particle => {
                particle.vx = (Math.random() - 0.5) * 0.5;
                particle.vy = (Math.random() - 0.5) * 0.5;
            });
        }
    });

    // Handle resize events
    window.addEventListener('resize', debounce(() => {
        // Close mobile menu on resize
        if (window.innerWidth > 768 && Elements.navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    }, 250));

})();