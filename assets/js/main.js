// Kontext LoRA Online - Main JavaScript

// Demo Tab Switching
function switchDemo(demoType) {
    // Hide all demo containers
    document.querySelectorAll('.demo-iframe-container').forEach(container => {
        container.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected demo container
    const selectedDemo = document.getElementById(`demo-${demoType}`);
    if (selectedDemo) {
        selectedDemo.classList.add('active');
    }
    
    // Add active class to clicked button
    event.target.classList.add('active');
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, false);
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.feature-card, .case-card, .resource-card, .blog-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
    
    // Mobile menu toggle (if needed)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Copy to clipboard functionality
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(function() {
            // Show success message
            showToast('Copied to clipboard!');
        }).catch(function(err) {
            console.error('Failed to copy: ', err);
            showToast('Failed to copy', 'error');
        });
    }
    
    // Toast notification
    function showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-weight: 500;
            z-index: 10000;
            opacity: 0;
            transform: translateX(100px);
            transition: all 0.3s ease-out;
        `;
        
        document.body.appendChild(toast);
        
        // Trigger animation
        setTimeout(() => {
            toast.style.opacity = '1';
            toast.style.transform = 'translateX(0)';
        }, 10);
        
        // Remove toast after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100px)';
            setTimeout(() => {
                document.body.removeChild(toast);
            }, 300);
        }, 3000);
    }
    
    // Enhanced demo interactions
    function enhanceDemoExperience() {
        const demoContainer = document.querySelector('.demo-container');
        if (!demoContainer) return;
        
        // Add loading states for iframes
        const iframes = demoContainer.querySelectorAll('iframe');
        iframes.forEach(iframe => {
            const loader = document.createElement('div');
            loader.className = 'iframe-loader';
            loader.innerHTML = `
                <div class="loader-spinner"></div>
                <p>Loading AI Demo...</p>
            `;
            loader.style.cssText = `
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: var(--surface);
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                color: var(--text-secondary);
                border-radius: 12px;
            `;
            
            const spinnerStyles = document.createElement('style');
            spinnerStyles.textContent = `
                .loader-spinner {
                    width: 40px;
                    height: 40px;
                    border: 3px solid var(--surface-light);
                    border-top: 3px solid var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-bottom: 16px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(spinnerStyles);
            
            const container = iframe.parentElement;
            container.style.position = 'relative';
            container.appendChild(loader);
            
            iframe.addEventListener('load', function() {
                loader.style.opacity = '0';
                setTimeout(() => {
                    if (loader.parentElement) {
                        loader.parentElement.removeChild(loader);
                    }
                }, 300);
            });
        });
    }
    
    enhanceDemoExperience();
    
    // Performance monitoring
    function monitorPerformance() {
        if ('performance' in window && 'measure' in performance) {
            window.addEventListener('load', function() {
                setTimeout(function() {
                    const navigation = performance.getEntriesByType('navigation')[0];
                    const loadTime = navigation.loadEventEnd - navigation.loadEventStart;
                    
                    if (loadTime > 3000) {
                        console.warn('Page load time is slow:', loadTime + 'ms');
                    }
                }, 0);
            });
        }
    }
    
    monitorPerformance();
    
    // Enhanced keyboard navigation
    document.addEventListener('keydown', function(e) {
        // ESC key to close modals or overlays
        if (e.key === 'Escape') {
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
            }
        }
        
        // Tab navigation enhancement
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    // Remove keyboard navigation class on mouse use
    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
    
    // Preload critical images
    function preloadImages() {
        const criticalImages = [
            'https://img.alicdn.com/imgextra/i3/O1CN01zTsWC71HGO8GJkPnl_!!6000000000730-0-tps-2685-853.jpg',
            'https://img.alicdn.com/imgextra/i3/O1CN01mLrLiR1t6GmWfUHhq_!!6000000005852-0-tps-6146-920.jpg',
            'https://storage.googleapis.com/falserverless/example_outputs/kontext_example_output.jpeg'
        ];
        
        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
    
    preloadImages();
});

// Global utilities
window.KontextLora = {
    // Copy text to clipboard
    copyText: function(text) {
        return navigator.clipboard.writeText(text);
    },
    
    // Show notification
    notify: function(message, type = 'info') {
        console.log(`[${type.toUpperCase()}] ${message}`);
        // Could integrate with a notification system here
    },
    
    // Track events (for analytics)
    track: function(eventName, properties = {}) {
        if (window.gtag) {
            window.gtag('event', eventName, properties);
        }
        console.log('Track event:', eventName, properties);
    },
    
    // Initialize demo switching
    initDemoSwitcher: function() {
        const tabBtns = document.querySelectorAll('.tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const demoType = this.textContent.toLowerCase().includes('style') ? 'style' : 'portrait';
                switchDemo(demoType);
            });
        });
    }
};

// Initialize on load
document.addEventListener('DOMContentLoaded', function() {
    if (window.KontextLora) {
        window.KontextLora.initDemoSwitcher();
    }
});

// Error handling
window.addEventListener('error', function(e) {
    console.error('JavaScript error:', e.error);
    // Could send to error reporting service
});

// Service worker registration for PWA capabilities
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker registered successfully');
            })
            .catch(function(error) {
                console.log('ServiceWorker registration failed');
            });
    });
}