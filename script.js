// Portfolio Enhancement Scripts

// Home button functionality
function goHome() {
    window.location.href = "index.html";
}

// Enhanced home button with animation
document.addEventListener('DOMContentLoaded', function () {
    const homeButton = document.getElementById("homeButton");
    if (homeButton) {
        homeButton.addEventListener("click", function () {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
                goHome();
            }, 150);
        });
    }
});

// Portfolio animations and interactions
class PortfolioAnimations {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupTypingEffect();
        this.setupParticleEffect();
        this.setupSkillProgress();
    }

    // Scroll-triggered animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.animate-on-scroll').forEach(el => {
            observer.observe(el);
        });
    }

    // Enhanced hover effects
    setupHoverEffects() {
        document.querySelectorAll('.hover-effect').forEach(element => {
            element.addEventListener('mouseenter', function () {
                this.style.transform = 'translateY(-5px) scale(1.02)';
                this.style.boxShadow = '0 15px 30px rgba(255, 105, 180, 0.3)';
            });

            element.addEventListener('mouseleave', function () {
                this.style.transform = 'translateY(0) scale(1)';
                this.style.boxShadow = '0 8px 24px rgba(255, 105, 180, 0.2)';
            });
        });
    }

    // Typing effect for headers
    setupTypingEffect() {
        const typingElements = document.querySelectorAll('.typing-effect');
        typingElements.forEach(element => {
            const text = element.textContent;
            element.textContent = '';
            element.style.borderRight = '2px solid #ff69b4';

            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                } else {
                    element.style.borderRight = 'none';
                }
            };

            // Start typing after a delay
            setTimeout(typeWriter, 500);
        });
    }

    // Particle effect for interactive elements
    setupParticleEffect() {
        document.querySelectorAll('.particle-trigger').forEach(element => {
            element.addEventListener('click', function (e) {
                this.createParticles(e);
            });
        });
    }

    // Create particle explosion effect
    createParticles(event) {
        const particles = 15;
        const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb'];

        for (let i = 0; i < particles; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.cssText = `
                position: absolute;
                width: 8px;
                height: 8px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                border-radius: 50%;
                pointer-events: none;
                left: ${event.clientX}px;
                top: ${event.clientY}px;
                animation: particle-explosion 0.8s ease-out forwards;
            `;

            document.body.appendChild(particle);

            // Remove particle after animation
            setTimeout(() => {
                particle.remove();
            }, 800);
        }
    }

    // Animated skill progress bars
    setupSkillProgress() {
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const progress = bar.getAttribute('data-progress');
            const fill = bar.querySelector('.progress-fill');

            if (fill) {
                setTimeout(() => {
                    fill.style.width = progress + '%';
                    fill.style.opacity = '1';
                }, 500);
            }
        });
    }

    // Smooth scroll to sections
    smoothScrollTo(target) {
        const element = document.querySelector(target);
        if (element) {
            element.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

    // Add floating animation to elements
    addFloatingEffect(selector) {
        document.querySelectorAll(selector).forEach((el, index) => {
            el.style.animation = `floating 3s ease-in-out infinite`;
            el.style.animationDelay = `${index * 0.2}s`;
        });
    }

    // Parallax effect for background elements
    setupParallax() {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.parallax');

            parallaxElements.forEach(element => {
                const speed = element.getAttribute('data-speed') || 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        });
    }
}

// Initialize portfolio animations
const portfolio = new PortfolioAnimations();

// Utility functions
const PortfolioUtils = {
    // Debounce function for performance
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function () {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Generate random color
    getRandomColor() {
        const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#ffd1dc'];
        return colors[Math.floor(Math.random() * colors.length)];
    },

    // Add CSS animation dynamically
    addAnimation(element, animationName, duration = '1s') {
        element.style.animation = `${animationName} ${duration} ease-out`;
    }
};

// Export for use in HTML files
window.PortfolioAnimations = PortfolioAnimations;
window.PortfolioUtils = PortfolioUtils;
