// Preloader Functionality
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    
    // Add a small delay for better user experience
    setTimeout(() => {
        preloader.classList.add('hidden');
        
        // Remove preloader from DOM after animation completes
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }, 1000);
});

// 3D Mouse Movement Effect for Preloader
document.addEventListener('DOMContentLoaded', function() {
    const preloader = document.getElementById('preloader');
    const cake = document.querySelector('.cake');
    const particles = document.querySelectorAll('.particle');
    
    if (preloader && cake) {
        preloader.addEventListener('mousemove', function(e) {
            const rect = preloader.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Calculate center of preloader
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate mouse position relative to center
            const mouseX = x - centerX;
            const mouseY = y - centerY;
            
            // Apply 3D tilt effect to cake
            const tiltX = (mouseY / centerY) * 10;
            const tiltY = (mouseX / centerX) * 10;
            
            cake.style.transform = `
                translateY(-15px) 
                rotateY(${tiltY}deg) 
                rotateX(${tiltX}deg) 
                translateZ(10px)
            `;
            
            // Add subtle movement to particles
            particles.forEach((particle, index) => {
                const speed = (index + 1) * 0.5;
                particle.style.transform = `
                    translateX(${mouseX * speed * 0.01}px) 
                    translateY(${mouseY * speed * 0.01}px)
                `;
            });
        });
        
        // Reset cake position when mouse leaves
        preloader.addEventListener('mouseleave', function() {
            cake.style.transform = 'translateY(-15px) rotateY(0deg) rotateX(0deg) translateZ(10px)';
            particles.forEach(particle => {
                particle.style.transform = 'translateX(0px) translateY(0px)';
            });
        });
    }
});

// Language Toggle Functionality
let currentLanguage = 'ar';

const translations = {
    ar: {
        // Navigation
        'الرئيسية': 'الرئيسية',
        'قصة الصردي': 'قصة الصردي',
        'منتجاتنا': 'منتجاتنا',
        'فروعنا': 'فروعنا',
        'عملاؤنا': 'عملاؤنا',
        'معرض الصور': 'معرض الصور',
        'تواصل معنا': 'تواصل معنا',
        
        // Hero Section
        'حلو عن حلو يفرق': 'حلو عن حلو يفرق',
        'أصالة المذاق المصري مع لمسة عصرية': 'أصالة المذاق المصري مع لمسة عصرية',
        'منذ عقود ونحن نصنع أجمل الحلويات بأفضل المكونات وأعلى معايير الجودة': 'منذ عقود ونحن نصنع أجمل الحلويات بأفضل المكونات وأعلى معايير الجودة',
        'اكتشف منتجاتنا': 'اكتشف منتجاتنا',
        
        // Section Headers
        'قصة الصردي': 'قصة الصردي',
        'Our Story': 'Our Story',
        'منتجاتنا': 'منتجاتنا',
        'Our Products': 'Our Products',
        'فروعنا': 'فروعنا',
        'Our Branches': 'Our Branches',
        'عملاؤنا يتحدثون': 'عملاؤنا يتحدثون',
        'What Our Customers Say': 'What Our Customers Say',
        'معرض الصور': 'معرض الصور',
        'Photo Gallery': 'Photo Gallery',
        'تواصل معنا': 'تواصل معنا',
        'Contact Us': 'Contact Us',
        
        // Social Media & Contact
        'تابعنا': 'تابعنا',
        'Follow Us': 'Follow Us',
        'الهاتف الساخن': 'الهاتف الساخن',
        'Hotline': 'Hotline',
        'متاح 24/7': 'متاح 24/7',
        'Available 24/7': 'Available 24/7',
        
        // Story Section
        'بداية المشروع': 'بداية المشروع',
        'افتتاح أول فرع في كفر الشيخ': 'افتتاح أول فرع في كفر الشيخ',
        'التوسع الأول': 'التوسع الأول',
        'افتتاح فرع الإسكندرية': 'افتتاح فرع الإسكندرية',
        'نمو العائلة': 'نمو العائلة',
        'افتتاح فرع طنطا': 'افتتاح فرع طنطا',
        'توسع إقليمي': 'توسع إقليمي',
        'افتتاح فرع دمنهور': 'افتتاح فرع دمنهور',
        'الوصول للقاهرة': 'الوصول للقاهرة',
        'افتتاح فرع الجيزة': 'افتتاح فرع الجيزة',
        
        // Products
        'حلويات شرقية': 'حلويات شرقية',
        'Oriental Sweets': 'Oriental Sweets',
        'باكلاوا، كنافة، مملح، وغيرها من أشهى الحلويات الشرقية': 'باكلاوا، كنافة، مملح، وغيرها من أشهى الحلويات الشرقية',
        'كيك': 'كيك',
        'Cakes': 'Cakes',
        'كيك عيد الميلاد، كيك الزفاف، وكيك المناسبات الخاصة': 'كيك عيد الميلاد، كيك الزفاف، وكيك المناسبات الخاصة',
        'شوكولاتة': 'شوكولاتة',
        'Chocolate': 'Chocolate',
        'شوكولاتة فاخرة بأشكال وأحجام مختلفة': 'شوكولاتة فاخرة بأشكال وأحجام مختلفة',
        'حلويات غربية': 'حلويات غربية',
        'Western Pastries': 'Western Pastries',
        'كرواسون، دانيش، إكلير، وغيرها من الحلويات الفرنسية': 'كرواسون، دانيش، إكلير، وغيرها من الحلويات الفرنسية',
        
        // Branches
        'كفر الشيخ': 'كفر الشيخ',
        'الإسكندرية': 'الإسكندرية',
        'طنطا': 'طنطا',
        'دمنهور': 'دمنهور',
        'الجيزة': 'الجيزة',
        'اختر فرعاً لعرض التفاصيل': 'اختر فرعاً لعرض التفاصيل',
        'Click on a branch to view details': 'Click on a branch to view details',
        
        // Contact Form
        'الاسم': 'الاسم',
        'البريد الإلكتروني': 'البريد الإلكتروني',
        'رسالتك': 'رسالتك',
        'إرسال الرسالة': 'إرسال الرسالة',
        
        // Footer
        'روابط سريعة': 'روابط سريعة',
        'تابعنا': 'تابعنا',
        'حلو عن حلو يفرق': 'حلو عن حلو يفرق',
        'جميع الحقوق محفوظة.': 'جميع الحقوق محفوظة.'
    },
    en: {
        // Navigation
        'الرئيسية': 'Home',
        'قصة الصردي': 'Our Story',
        'منتجاتنا': 'Products',
        'فروعنا': 'Branches',
        'عملاؤنا': 'Testimonials',
        'معرض الصور': 'Gallery',
        'تواصل معنا': 'Contact',
        
        // Hero Section
        'حلو عن حلو يفرق': 'Quality Makes the Difference',
        'أصالة المذاق المصري مع لمسة عصرية': 'Authentic Egyptian Taste with a Modern Touch',
        'منذ عقود ونحن نصنع أجمل الحلويات بأفضل المكونات وأعلى معايير الجودة': 'For decades, we have been crafting the most beautiful pastries with the finest ingredients and highest quality standards',
        'اكتشف منتجاتنا': 'Discover Our Products',
        
        // Section Headers
        'قصة الصردي': 'Our Story',
        'Our Story': 'Our Story',
        'منتجاتنا': 'Our Products',
        'Our Products': 'Our Products',
        'فروعنا': 'Our Branches',
        'Our Branches': 'Our Branches',
        'عملاؤنا يتحدثون': 'Customer Testimonials',
        'What Our Customers Say': 'What Our Customers Say',
        'رأي الناس في حلويات الصردي': 'Customer Opinions About Al Sorady Patisserie',
        'Customer Opinions About Al Sorady Patisserie': 'Customer Opinions About Al Sorady Patisserie',
        'معرض الصور': 'Photo Gallery',
        'Photo Gallery': 'Photo Gallery',
        'تواصل معنا': 'Contact Us',
        'Contact Us': 'Contact Us',
        
        // Story Section
        'بداية المشروع': 'Project Begins',
        'افتتاح أول فرع في كفر الشيخ': 'Opening first branch in Kafr El Sheikh',
        'التوسع الأول': 'First Expansion',
        'افتتاح فرع الإسكندرية': 'Opening Alexandria branch',
        'نمو العائلة': 'Family Growth',
        'افتتاح فرع طنطا': 'Opening Tanta branch',
        'توسع إقليمي': 'Regional Expansion',
        'افتتاح فرع دمنهور': 'Opening Damanhour branch',
        'الوصول للقاهرة': 'Reaching Cairo',
        'افتتاح فرع الجيزة': 'Opening Giza branch',
        
        // Products
        'حلويات شرقية': 'Oriental Sweets',
        'Oriental Sweets': 'Oriental Sweets',
        'باكلاوا، كنافة، مملح، وغيرها من أشهى الحلويات الشرقية': 'Baklava, Kunafa, Mamoul, and other delicious oriental sweets',
        'كيك': 'Cakes',
        'Cakes': 'Cakes',
        'كيك عيد الميلاد، كيك الزفاف، وكيك المناسبات الخاصة': 'Birthday cakes, wedding cakes, and special occasion cakes',
        'شوكولاتة': 'Chocolate',
        'Chocolate': 'Chocolate',
        'شوكولاتة فاخرة بأشكال وأحجام مختلفة': 'Luxury chocolate in various shapes and sizes',
        'حلويات غربية': 'Western Pastries',
        'Western Pastries': 'Western Pastries',
        'كرواسون، دانيش، إكلير، وغيرها من الحلويات الفرنسية': 'Croissants, Danish, Eclairs, and other French pastries',
        
        // Branches
        'كفر الشيخ': 'Kafr El Sheikh',
        'الإسكندرية': 'Alexandria',
        'طنطا': 'Tanta',
        'دمنهور': 'Damanhour',
        'الجيزة': 'Giza',
        'اختر فرعاً لعرض التفاصيل': 'Select a branch to view details',
        'Click on a branch to view details': 'Click on a branch to view details',
        
        // Contact Form
        'الاسم': 'Name',
        'البريد الإلكتروني': 'Email',
        'رسالتك': 'Your Message',
        'إرسال الرسالة': 'Send Message',
        
        // Footer
        'روابط سريعة': 'Quick Links',
        'تابعنا': 'Follow Us',
        'حلو عن حلو يفرق': 'Quality Makes the Difference',
        'جميع الحقوق محفوظة.': 'All Rights Reserved.',
        
        // Social Media & Contact
        'تابعنا': 'Follow Us',
        'Follow Us': 'Follow Us',
        'الهاتف الساخن': 'Hotline',
        'Hotline': 'Hotline',
        'متاح 24/7': 'Available 24/7',
        'Available 24/7': 'Available 24/7'
    }
};

function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';
    const body = document.body;
    
    if (currentLanguage === 'en') {
        body.setAttribute('dir', 'ltr');
        body.classList.add('english');
    } else {
        body.setAttribute('dir', 'rtl');
        body.classList.remove('english');
    }
    
    updateLanguageDisplay();
    updateContent();
}

function updateLanguageDisplay() {
    const arText = document.querySelector('.ar-text');
    const enText = document.querySelector('.en-text');
    
    if (currentLanguage === 'ar') {
        arText.style.display = 'inline';
        enText.style.display = 'none';
    } else {
        arText.style.display = 'none';
        enText.style.display = 'inline';
    }
}

function updateContent() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Update form placeholders
    updateFormPlaceholders();
}

function updateFormPlaceholders() {
    const inputs = document.querySelectorAll('input[data-en-placeholder], textarea[data-en-placeholder]');
    inputs.forEach(input => {
        const arPlaceholder = input.placeholder;
        const enPlaceholder = input.getAttribute('data-en-placeholder');
        
        if (currentLanguage === 'en') {
            input.placeholder = enPlaceholder;
        } else {
            input.placeholder = arPlaceholder;
        }
    });
}

// Branch Information
const branchData = {
    'kafr-sheikh': {
        ar: {
            name: 'كفر الشيخ',
            address: 'شارع البحر، وسط البلد، كفر الشيخ',
            phone: '+20 47 123 4567',
            hours: 'السبت - الخميس: 8 ص - 10 م، الجمعة: 2 م - 10 م'
        },
        en: {
            name: 'Kafr El Sheikh',
            address: 'Bahr Street, City Center, Kafr El Sheikh',
            phone: '+20 47 123 4567',
            hours: 'Saturday - Thursday: 8 AM - 10 PM, Friday: 2 PM - 10 PM'
        }
    },
    'alexandria': {
        ar: {
            name: 'الإسكندرية',
            address: 'شارع فؤاد، وسط البلد، الإسكندرية',
            phone: '+20 3 123 4567',
            hours: 'السبت - الخميس: 8 ص - 10 م، الجمعة: 2 م - 10 م'
        },
        en: {
            name: 'Alexandria',
            address: 'Fouad Street, City Center, Alexandria',
            phone: '+20 3 123 4567',
            hours: 'Saturday - Thursday: 8 AM - 10 PM, Friday: 2 PM - 10 PM'
        }
    },
    'tanta': {
        ar: {
            name: 'طنطا',
            address: 'شارع البحر، وسط البلد، طنطا',
            phone: '+20 40 123 4567',
            hours: 'السبت - الخميس: 8 ص - 10 م، الجمعة: 2 م - 10 م'
        },
        en: {
            name: 'Tanta',
            address: 'Bahr Street, City Center, Tanta',
            phone: '+20 40 123 4567',
            hours: 'Saturday - Thursday: 8 AM - 10 PM, Friday: 2 PM - 10 PM'
        }
    },
    'damanhour': {
        ar: {
            name: 'دمنهور',
            address: 'شارع البحر، وسط البلد، دمنهور',
            phone: '+20 45 123 4567',
            hours: 'السبت - الخميس: 8 ص - 10 م، الجمعة: 2 م - 10 م'
        },
        en: {
            name: 'Damanhour',
            address: 'Bahr Street, City Center, Damanhour',
            phone: '+20 45 123 4567',
            hours: 'Saturday - Thursday: 8 AM - 10 PM, Friday: 2 PM - 10 PM'
        }
    },
    'giza': {
        ar: {
            name: 'الجيزة',
            address: 'شارع الهرم، وسط البلد، الجيزة',
            phone: '+20 2 123 4567',
            hours: 'السبت - الخميس: 8 ص - 10 م، الجمعة: 2 م - 10 م'
        },
        en: {
            name: 'Giza',
            address: 'Pyramid Street, City Center, Giza',
            phone: '+20 2 123 4567',
            hours: 'Saturday - Thursday: 8 AM - 10 PM, Friday: 2 PM - 10 PM'
        }
    }
};

function showBranchInfo(branchId) {
    const branchDetails = document.getElementById('branch-details');
    const branch = branchData[branchId];
    
    if (branch) {
        const lang = currentLanguage;
        const data = branch[lang];
        
        // Add fade out effect
        branchDetails.style.opacity = '0';
        branchDetails.style.transform = 'translateY(10px)';
        
        setTimeout(() => {
            branchDetails.innerHTML = `
                <div class="branch-header">
                    <i class="fas fa-store"></i>
                    <h3>${data.name}</h3>
                    <p>${lang === 'ar' ? 'تفاصيل الفرع' : 'Branch Details'}</p>
                </div>
                <div class="branch-info">
                    <div class="info-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <div>
                            <strong>${lang === 'ar' ? 'العنوان' : 'Address'}:</strong>
                            <span>${data.address}</span>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-phone"></i>
                        <div>
                            <strong>${lang === 'ar' ? 'الهاتف' : 'Phone'}:</strong>
                            <span>${data.phone}</span>
                        </div>
                    </div>
                    <div class="info-item">
                        <i class="fas fa-clock"></i>
                        <div>
                            <strong>${lang === 'ar' ? 'ساعات العمل' : 'Working Hours'}:</strong>
                            <span>${data.hours}</span>
                        </div>
                    </div>
                </div>
                <div class="branch-actions">
                    <button class="cta-button secondary" onclick="copyToClipboard('${data.phone}')">
                        <i class="fas fa-copy"></i>
                        ${lang === 'ar' ? 'نسخ الرقم' : 'Copy Number'}
                    </button>
                    <button class="cta-button primary" onclick="openWhatsApp('${data.phone}')">
                        <i class="fab fa-whatsapp"></i>
                        ${lang === 'ar' ? 'واتساب' : 'WhatsApp'}
                    </button>
                </div>
            `;
            
            // Add fade in effect
            branchDetails.style.opacity = '1';
            branchDetails.style.transform = 'translateY(0)';
        }, 200);
    }
}

// Copy phone number to clipboard
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(function() {
        // Show success message
        const button = event.target.closest('button');
        const originalText = button.innerHTML;
        button.innerHTML = `<i class="fas fa-check"></i> ${currentLanguage === 'ar' ? 'تم النسخ!' : 'Copied!'}`;
        button.style.background = '#28a745';
        
        setTimeout(() => {
            button.innerHTML = originalText;
            button.style.background = '';
        }, 2000);
    });
}

// Open WhatsApp with phone number
function openWhatsApp(phone) {
    const message = currentLanguage === 'ar' 
        ? 'مرحباً، أريد معلومات عن فرعكم' 
        : 'Hello, I would like information about your branch';
    const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
}

// Initialize branch click events
document.addEventListener('DOMContentLoaded', function() {
    const mapPins = document.querySelectorAll('.map-pin');
    
    mapPins.forEach(pin => {
        pin.addEventListener('click', function() {
            const branchId = this.getAttribute('data-branch');
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            showBranchInfo(branchId);
            
            // Remove active class from all pins
            mapPins.forEach(p => p.classList.remove('active'));
            // Add active class to clicked pin
            this.classList.add('active');
            
            // Add connection line highlight
            highlightConnectionLines(branchId);
        });
        
        // Add hover effect for better UX
        pin.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1.1) translateY(-3px)';
            }
        });
        
        pin.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
            }
        });
    });
    
    // Highlight connection lines for active branch
    function highlightConnectionLines(branchId) {
        const connectionLines = document.querySelectorAll('.connection-line');
        connectionLines.forEach(line => {
            const from = line.getAttribute('data-from');
            const to = line.getAttribute('data-to');
            
            if (from === branchId || to === branchId) {
                line.style.background = 'linear-gradient(90deg, transparent, rgba(236, 154, 179, 0.6), transparent)';
                line.style.animation = 'connectionFlow 1.5s ease-in-out infinite';
            } else {
                line.style.background = 'linear-gradient(90deg, transparent, rgba(236, 154, 179, 0.3), transparent)';
                line.style.animation = 'connectionFlow 3s ease-in-out infinite';
            }
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const message = this.querySelector('textarea').value;
            
            // Simple validation
            if (name && email && message) {
                // Show success message
                const submitButton = this.querySelector('.submit-button');
                const originalText = submitButton.textContent;
                
                submitButton.textContent = currentLanguage === 'ar' ? 'تم الإرسال!' : 'Sent!';
                submitButton.style.background = '#28a745';
                
                // Reset form
                this.reset();
                
                // Reset button after 3 seconds
                setTimeout(() => {
                    submitButton.textContent = originalText;
                    submitButton.style.background = '';
                }, 3000);
            }
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Mobile menu toggle
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileMenuToggle && navMenu) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
    
    // Initialize language display
    updateLanguageDisplay();
});

// Scroll indicator functionality
document.addEventListener('DOMContentLoaded', function() {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const storySection = document.getElementById('story');
            if (storySection) {
                // Add visual feedback
                scrollIndicator.style.transform = 'translateX(-50%) scale(0.95)';
                
                // Scroll to story section
                storySection.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Reset transform after animation
                setTimeout(() => {
                    scrollIndicator.style.transform = 'translateX(-50%) scale(1)';
                }, 200);
            }
        });
        
        // Add cursor pointer to show it's clickable
        scrollIndicator.style.cursor = 'pointer';
        
        // Add hover effect for better UX
        scrollIndicator.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(-50%) scale(1.05)';
        });
        
        scrollIndicator.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(-50%) scale(1)';
        });
    }
});

// Add CSS for active map pin
const style = document.createElement('style');
style.textContent = `
    .map-pin.active {
        transform: scale(1.2);
        z-index: 10;
    }
    
    .map-pin.active i {
        color: var(--primary-dark);
    }
    
    .map-pin.active span {
        background: var(--primary-dark);
    }
    
    .nav-menu.active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: white;
        box-shadow: var(--shadow);
        padding: 1rem;
    }
    
    .mobile-menu-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-toggle.active span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }
`;
document.head.appendChild(style);
