// Tailwind Custom Configuration
tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#3a6659',
                    dark: '#4a8b7b'
                },
                secondary: {
                    light: '#8b6a3b',
                    dark: '#b5894d'
                },
                accent: {
                    light: '#e8d4a9',
                    dark: '#f0e0b0'
                },
                dark: {
                    light: '#2c423a',
                    dark: '#1a2a24'
                },
                light: {
                    light: '#f5f2eb',
                    dark: '#1a1a1a'
                },
                text: {
                    light: '#333333',
                    dark: '#e5e5e5'
                }
            },
            fontFamily: {
                sans: ['Montserrat', 'sans-serif'],
                serif: ['Marcellus', 'serif']
            },
            animation: {
                'fade-in': 'fadeIn 1s ease-in-out',
                'slide-up': 'slideUp 0.8s ease-out'
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' }
                }
            }
        }
    }
}

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Check for saved user preference or use system preference
const userTheme = localStorage.getItem('theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

// Initial theme check
const themeCheck = () => {
    if (userTheme === 'dark' || (!userTheme && systemTheme)) {
        html.classList.add('dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
};

// Manual theme switch
const themeSwitch = () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        html.classList.add('dark');
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
};

// Add event listener for theme toggle
themeToggle.addEventListener('click', themeSwitch);

// Invoke theme check on initial load
themeCheck();

// Language Toggle Functionality
const languageToggle = document.getElementById('language-toggle');

const setLanguage = (lang) => {
    const enTexts = document.querySelectorAll('.en-text');
    const hiTexts = document.querySelectorAll('.hi-text');

    if (lang === 'hi') {
        enTexts.forEach(el => el.classList.add('hidden'));
        hiTexts.forEach(el => el.classList.remove('hidden'));
        document.documentElement.lang = 'hi';
        localStorage.setItem('language', 'hi');
    } else {
        hiTexts.forEach(el => el.classList.add('hidden'));
        enTexts.forEach(el => el.classList.remove('hidden'));
        document.documentElement.lang = 'en';
        localStorage.setItem('language', 'en');
    }
};

languageToggle.addEventListener('click', () => {
    const currentLang = localStorage.getItem('language') || 'en';
    setLanguage(currentLang === 'en' ? 'hi' : 'en');
});

// Initialize language on page load
setLanguage(localStorage.getItem('language') || 'en');


// Initialize Map
function initMap() {
    // Approximate coordinates for Baranti, Purulia
    const map = L.map('location-map').setView([23.5833, 86.8333], 13);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Add marker for Kingsukh Guest House
    L.marker([23.5833, 86.8333]).addTo(map)
        .bindPopup('Kingsukh Guest House<br>Beside Barshal Water Tank, Manpur, Barhanti')
        .openPopup();
}

// Wait for DOM to load before running scripts
document.addEventListener('DOMContentLoaded', function() {
    initMap();
    
    // Mobile Menu Toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    // Back to Top Button
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('opacity-0', 'invisible');
            backToTopButton.classList.add('opacity-100', 'visible');
        } else {
            backToTopButton.classList.remove('opacity-100', 'visible');
            backToTopButton.classList.add('opacity-0', 'invisible');
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Allow modal links to function without scrolling
            if (href === '#login' || href === '#signup') {
                return;
            }
            e.preventDefault();
            
            if (href === '#') return;
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (!mobileMenu.classList.contains('hidden')) {
                    mobileMenu.classList.add('hidden');
                }
            }
        });
    });
    
    // Set min date for booking forms
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('book-check-in').setAttribute('min', today);
    document.getElementById('book-check-out').setAttribute('min', today);

    // Login/Signup Modal Functionality
    const loginModal = document.getElementById('login-modal');
    const signupModal = document.getElementById('signup-modal');
    
    // Open login modal
    document.querySelectorAll('a[href="#login"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.classList.remove('hidden');
            signupModal.classList.add('hidden');
        });
    });
    
    // Open signup modal
    document.querySelectorAll('a[href="#signup"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.remove('hidden');
            loginModal.classList.add('hidden');
        });
    });
    
    // Close modals with buttons
    document.getElementById('close-login').addEventListener('click', () => loginModal.classList.add('hidden'));
    document.getElementById('close-signup').addEventListener('click', () => signupModal.classList.add('hidden'));
    
    // Switch between login and signup
    document.querySelectorAll('.switch-to-signup').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            loginModal.classList.add('hidden');
            signupModal.classList.remove('hidden');
        });
    });
    
    document.querySelectorAll('.switch-to-login').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            signupModal.classList.add('hidden');
            loginModal.classList.remove('hidden');
        });
    });
    
    // Close modal when clicking outside
    [loginModal, signupModal].forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
});