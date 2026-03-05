/* ============================================
   LANDING PAGE SCRIPTS - Animations & Interactivity
   ============================================
   Organization:
   1. Initialization & Setup
   2. Hero Pop Animation on Load
   3. Scroll-triggered Animations
   4. Button Event Listeners
   5. Intersection Observer for Scroll Reveals
   6. Utility Functions
   ============================================ */

/* ============================================
   1. INITIALIZATION & SETUP
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    console.log('Landing page initialized');
    
    // Initialize all interactive elements
    initializeHeroPopAnimation();  // Pop animation on page load
    initializeScrollAnimations();  // Scroll animations for below content
    initializeButtonListeners();
    initializeProfileCardInteractivity();
    initializeLearnMoreButton();
});

/* ============================================
   2. HERO POP ANIMATION ON LOAD
   ============================================ */

/**
 * Trigger pop + fade-in animation on hero section when page loads
 * This fires automatically via CSS animation on .hero-container
 * But we can also add staggered animations for child elements
 */
function initializeHeroPopAnimation() {
    const heroContainer = document.querySelector('.hero-container');
    const heroContent = document.querySelector('.hero-content');
    const profileCard = document.querySelector('.profile-card');
    
    if (heroContainer) {
        console.log('Hero pop animation initialized - will play automatically on load');
        
        // Hero elements already have animations defined in CSS
        // This function is for any additional pop animation logic
        // Elements animate with staggered timing:
        // - .hero-container: 0s (bouncePopFadeIn 0.9s)
        // - .hero-left: 0.1s (popFadeIn 0.8s)
        // - .profile-card: 0.15s (popFadeIn 0.8s)
    }
}

/* ============================================
   3. SCROLL-TRIGGERED ANIMATIONS
   ============================================ */

/**
 * Initialize scroll-triggered fade-in-up animations
 * Content below hero section animates in when scrolled into view
 * Uses Intersection Observer for performance
 */
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'  // Trigger slightly before element fully enters viewport
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class when element enters viewport
                entry.target.classList.add('scroll-animate');
                observer.unobserve(entry.target);
                console.log('Scroll animation triggered for:', entry.target.className);
            }
        });
    }, observerOptions);

    // Select all elements below hero that should animate on scroll
    // These are typically sections that appear AFTER the hero section
    // Include explicit per-element triggers (`.scroll-trigger`) added to landingPage.html
    const scrollAnimateElements = document.querySelectorAll(
        '.scroll-trigger, .sidebar, .main-content, .aboutMe, .Thirdpart, .goals, .quote, .footer'
    );

    scrollAnimateElements.forEach((element, index) => {
        // Set initial state for scroll animations
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        element.style.transitionDelay = (index * 0.1) + 's';  // Stagger animations
        
        observer.observe(element);
    });
    
    console.log('Scroll animations initialized for', scrollAnimateElements.length, 'elements');
}

/* ============================================
   4. BUTTON EVENT LISTENERS
   ============================================ */

/**
 * Initialize all button interactions
 */
function initializeButtonListeners() {
    // "Get in Touch" button
    const getInTouchBtn = document.getElementById('getInTouchBtn');
    if (getInTouchBtn) {
        getInTouchBtn.addEventListener('click', handleGetInTouch);
        getInTouchBtn.addEventListener('mouseenter', addButtonGlow);
        getInTouchBtn.addEventListener('mouseleave', removeButtonGlow);
    }

    // "View My Work" button
    const viewWorkBtn = document.getElementById('viewWorkBtn');
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', handleViewWork);
        viewWorkBtn.addEventListener('mouseenter', addButtonGlow);
        viewWorkBtn.addEventListener('mouseleave', removeButtonGlow);
    }

    // "Hire Me" button
    const hireBtn = document.getElementById('hireMeBtn');
    if (hireBtn) {
        hireBtn.addEventListener('click', handleHireMe);
        hireBtn.addEventListener('mouseenter', addButtonGlow);
        hireBtn.addEventListener('mouseleave', removeButtonGlow);
    }
}

/**
 * Handle "Get in Touch" button click
 */
function handleGetInTouch(event) {
    event.preventDefault();
    console.log('Get in Touch clicked');
    
    // Scroll to contact section or open modal
    const contactSection = document.getElementById('contact');
    if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
        // Fallback: alert user or navigate to contact page
        window.location.href = './contact.html';
    }
}

/**
 * Handle "View My Work" button click
 */
function handleViewWork(event) {
    event.preventDefault();
    console.log('View My Work clicked');
    
    // Navigate to achievements page
    window.location.href = './achievements.html';
}

/**
 * Handle "Hire Me" button click
 */
function handleHireMe(event) {
    event.preventDefault();
    console.log('Hire Me clicked');
    
    // Open contact form or email
    window.location.href = 'mailto:your-email@example.com?subject=Hire Me - JFMDevfolio';
}

/**
 * Add glow effect on button hover
 */
function addButtonGlow(event) {
    event.currentTarget.style.filter = 'drop-shadow(0 0 15px rgba(255, 107, 53, 0.6))';
}

/**
 * Remove glow effect on button leave
 */
function removeButtonGlow(event) {
    event.currentTarget.style.filter = 'drop-shadow(0 0 0px transparent)';
}

/**
 * Initialize Learn More button to toggle hero and main content
 */
function initializeLearnMoreButton() {
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const mainWrapper = document.getElementById('mainWrapper');
    const hero = document.querySelector('.hero');

    if (learnMoreBtn && mainWrapper && hero) {
        learnMoreBtn.addEventListener('click', function() {
            // Hide hero section with fade-out
            hero.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            hero.style.opacity = '0';
            hero.style.transform = 'translateY(-20px)';

            // Show main content after hero fades out
            setTimeout(() => {
                hero.style.display = 'none';
                mainWrapper.classList.add('show');
                
                // Smooth scroll to top of main content
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            }, 500);

            console.log('Learn More clicked - transitioning to main content');
        });
    }
}

/* ============================================
   5. PROFILE CARD INTERACTIVITY
   ============================================ */

/**
 * Initialize profile card interactivity
 * Adds hover effects and click interactions
 */
function initializeProfileCardInteractivity() {
    const profileCard = document.querySelector('.profile-card');
    const profileImageWrapper = document.querySelector('.profile-image-wrapper');

    if (profileCard) {
        profileCard.addEventListener('click', handleProfileCardClick);
    }

    if (profileImageWrapper) {
        profileImageWrapper.addEventListener('mousemove', handleImageHover);
    }
}

/**
 * Handle profile card click
 * Could trigger modal, lightbox, or social links
 */
function handleProfileCardClick(event) {
    console.log('Profile card clicked');
    // Add ripple effect or other interaction
    addRippleEffect(event, event.currentTarget);
}

/**
 * Create ripple effect on click
 */
function addRippleEffect(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    element.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
}

/**
 * Handle image hover for parallax effect
 */
function handleImageHover(event) {
    const image = event.currentTarget;
    const rect = image.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const xRotate = (y - 0.5) * 10; // Max 10deg rotation
    const yRotate = (x - 0.5) * -10;

    image.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg)`;
}

/**
 * Reset image perspective on mouse leave
 */
function resetImagePerspective() {
    const imageWrapper = document.querySelector('.profile-image-wrapper');
    if (imageWrapper) {
        imageWrapper.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    }
}

/* ============================================
   5. UTILITY FUNCTIONS
   ============================================ */

/**
 * Log analytics or track user interactions
 */
function trackEvent(eventName, eventData = {}) {
    console.log(`Event: ${eventName}`, eventData);
    // Can integrate with Google Analytics or custom analytics
    // Example: gtag('event', eventName, eventData);
}

/**
 * Debounce function for resize events
 */
function debounce(func, delay = 250) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func.apply(this, args), delay);
    };
}

/**
 * Handle window resize for responsive adjustments
 */
window.addEventListener('resize', debounce(() => {
    console.log('Window resized');
    // Add responsive adjustments if needed
}, 250));

/**
 * Scroll-to-top helper
 */
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

/**
 * Add keyboard accessibility
 */
document.addEventListener('keydown', (event) => {
    // ESC key for modals or overlays
    if (event.key === 'Escape') {
        console.log('Escape key pressed');
    }

    // Keyboard navigation for buttons
    if (event.key === 'Enter' || event.key === ' ') {
        if (event.target.tagName === 'BUTTON') {
            event.target.click();
        }
    }
});

/* ============================================
   ACCESSIBILITY FEATURES
   ============================================ */

// Ensure reduced motion preferences are respected
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
    console.log('Reduced motion preference detected');
}

// Add focus trap for keyboard navigation
function manageFocus(event) {
    if (event.key === 'Tab') {
        const focusableElements = document.querySelectorAll(
            'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length > 0) {
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (document.activeElement === lastElement && !event.shiftKey) {
                event.preventDefault();
                firstElement.focus();
            } else if (document.activeElement === firstElement && event.shiftKey) {
                event.preventDefault();
                lastElement.focus();
            }
        }
    }
}

document.addEventListener('keydown', manageFocus);

console.log('Landing page scripts loaded successfully');
