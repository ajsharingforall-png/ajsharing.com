// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing features...');
    
    // Initialize all features
    initNavigation();
    initScrollAnimations();
    initButtonInteractions();
    initStatsCounter();
    initTestimonialsSlider();
    initParallaxEffects();
    initLanguageSelector();
    
    // Initialize modals
    initModals();
    
    // Update links from config
    if (typeof updateLinks === 'function') {
        updateLinks();
    }
    
    console.log('All features initialized');
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Skip if href is just "#" (no target)
            if (href === '#') {
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                navLinks.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.feature-section, .cta-section, .testimonial').forEach(el => {
        observer.observe(el);
    });
}

// Button interactions
function initButtonInteractions() {
    // Add ripple effect to buttons
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add hover effects
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Stats counter animation
function initStatsCounter() {
    const stats = document.querySelectorAll('.stat-number');
    
    const countUp = (element, target, duration = 2000) => {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + (element.textContent.includes('+') ? '+' : '');
            }
        }, 16);
    };

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent;
                let number = parseInt(text.replace(/\D/g, ''));
                
                if (text.includes('K')) {
                    number *= 1000;
                }
                
                countUp(target, number);
                statsObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => statsObserver.observe(stat));
}

// Testimonial slider (legacy function - keeping for compatibility)
function initTestimonialSlider() {
    // This function is now replaced by initTestimonialsSlider()
    // Keeping it for backward compatibility
    console.log('Legacy testimonial slider function called - using new implementation');
    initTestimonialsSlider();
}

// Parallax effects
function initParallaxEffects() {
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.floating-card');
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }

    .animate-in {
        animation: slideInUp 0.8s ease-out forwards;
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .navbar.scrolled {
        background: rgba(10, 10, 10, 0.98);
        box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    }

    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: rgba(10, 10, 10, 0.98);
        backdrop-filter: blur(20px);
        padding: 20px;
        border-top: 1px solid var(--border-color);
    }

    .nav-toggle.active span:nth-child(1) {
        transform: rotate(45deg) translate(5px, 5px);
    }

    .nav-toggle.active span:nth-child(2) {
        opacity: 0;
    }

    .nav-toggle.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -6px);
    }

    .testimonial {
        transition: all 0.3s ease;
    }

    .floating-card {
        transition: transform 0.3s ease;
    }

    .btn {
        position: relative;
        overflow: hidden;
    }

    .feature-section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }

    .feature-section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }

    .cta-section {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s ease;
    }

    .cta-section.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
`;

document.head.appendChild(style);

// Add loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Add loading animation CSS
    const loadingStyle = document.createElement('style');
    loadingStyle.textContent = `
        body {
            opacity: 0;
            transition: opacity 0.5s ease;
        }
        
        body.loaded {
            opacity: 1;
        }
        
        .hero-content {
            opacity: 0;
            transform: translateY(30px);
            animation: fadeInUp 1s ease-out 0.3s forwards;
        }
        
        .hero-visual {
            opacity: 0;
            transform: translateX(30px);
            animation: fadeInRight 1s ease-out 0.6s forwards;
        }
        
        @keyframes fadeInRight {
            from {
                opacity: 0;
                transform: translateX(30px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
    `;
    document.head.appendChild(loadingStyle);
});

// Add cursor effects
document.addEventListener('mousemove', function(e) {
    const cursor = document.querySelector('.cursor') || createCursor();
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

function createCursor() {
    const cursor = document.createElement('div');
    cursor.className = 'cursor';
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.5;
        transform: translate(-50%, -50%);
        transition: all 0.1s ease;
    `;
    document.body.appendChild(cursor);
    return cursor;
}

// Add hover effect to interactive elements
document.querySelectorAll('a, button, .floating-card').forEach(element => {
    element.addEventListener('mouseenter', function() {
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursor.style.opacity = '0.2';
        }
    });
    
    element.addEventListener('mouseleave', function() {
        const cursor = document.querySelector('.cursor');
        if (cursor) {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '0.5';
        }
    });
});

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: var(--gradient-primary);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

createScrollProgress();

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 1000);
    }
});

// Add particle background effect
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
        overflow: hidden;
    `;
    document.body.appendChild(particlesContainer);
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: 0.3;
            animation: float-particle ${3 + Math.random() * 4}s infinite linear;
            left: ${Math.random() * 100}%;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
    
    const particleStyle = document.createElement('style');
    particleStyle.textContent = `
        @keyframes float-particle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 0.3;
            }
            90% {
                opacity: 0.3;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(particleStyle);
}

createParticles();

// Language selector functionality
function initLanguageSelector() {
    console.log('Initializing language selector...');
    const langOptions = document.querySelectorAll('.lang-option');
    const langBtn = document.querySelector('.lang-btn');
    const langDropdown = document.querySelector('.lang-dropdown');
    
    if (!langBtn || langOptions.length === 0) {
        console.error('Language selector elements not found');
        return;
    }
    
    // Toggle dropdown on button click
    langBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.classList.remove('show');
        }
    });
    
    langOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // Remove active class from all options
            langOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Update the button text
            const flag = this.querySelector('.flag').textContent;
            const text = this.querySelector('span:last-child').textContent;
            
            const btnFlag = langBtn.querySelector('.flag');
            const btnText = langBtn.querySelector('span:last-child');
            
            if (btnFlag) btnFlag.textContent = flag;
            if (btnText) btnText.textContent = text;
            
            // Get language from data attribute
            const language = this.getAttribute('data-lang');
            console.log('Language changed to:', language);
            
            // Switch language content
            if (language === 'my') {
                switchToMyanmar();
            } else {
                switchToEnglish();
            }
            
            // Close dropdown
            langDropdown.classList.remove('show');
        });
    });
    
    // Initialize with English by default (but don't call switchToEnglish to avoid reload)
    console.log('Setting default language to English');
    // The page already loads in English, so no need to switch
}

// Initialize modals
function initModals() {
    console.log('Initializing modals...');
    
    // Add event listeners for modal close buttons
    const closeButtons = document.querySelectorAll('.close');
    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            if (modal) {
                modal.style.display = 'none';
            }
        });
    });
    
    // Add event listeners for "View Plans" button
    const viewPlansButtons = document.querySelectorAll('[onclick="openPricingModal()"]');
    viewPlansButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            openPricingModal();
        });
    });
    
    console.log('Modals initialized');
}

// Language switching functions
function switchToMyanmar() {
    console.log('Switching to Myanmar language');
    
    try {
    
    const myanmarContent = {
        // Hero Section
        heroTitle: 'AJ Sharing: YouTube သင်ခန်းစာများနှင့် Telegram Bot များ',
        heroSubtitle: 'ကျွန်ုပ်၏ နောက်ဆုံးရ ဗီဒီယိုများကို ကြည့်ရှုပါ၊ အားကောင်းသော Telegram bot များကို စူးစမ်းပါ၊ သင့်လိုအပ်ချက်များအတွက် bot များကို အသုံးပြုရန် အစီအစဉ်ကို ရွေးချယ်ပါ။',
        watchVideos: 'နောက်ဆုံးရ ဗီဒီယိုများကို ကြည့်ရှုပါ',
        tryBot: 'ကျွန်ုပ်တို့၏ Bot ကို စမပ်ကြည့်ပါ',
        
        // Navigation
        home: 'မူလစာမျက်နှာ',
        features: 'အင်္ဂါရပ်များ',
        pricing: 'စျေးနှုန်း',
        contact: 'ဆက်သွယ်ရန်',
        
        // Features
        aiBots: 'AI ဖြင့် မောင်းနှင်သော Telegram Bot များ',
        aiBotsDesc: 'ကျွန်ုပ်တို့၏ ဉာဏ်ရည်တု Telegram bot များနှင့် အနာဂတ်အလိုအလျောက်လုပ်ဆောင်မှုကို အတွေ့အကြုံရှိပါ။',
        tutorials: 'ကျွမ်းကျင်သူ YouTube သင်ခန်းစာများ',
        tutorialsDesc: 'ကျွန်ုပ်တို့၏ ပြည့်စုံသော YouTube သင်ခန်းစာများဖြင့် အကောင်းဆုံးမှ သင်ယူပါ။',
        pricingTitle: 'ပြောင်းလွယ်ပြင်လွယ် စျေးနှုန်းအစီအစဉ်များ',
        pricingDesc: 'သင့်စီးပွားရေးလိုအပ်ချက်များအတွက် အကောင်းဆုံးအစီအစဉ်ကို ရွေးချယ်ပါ။',
        viewPlans: 'အစီအစဉ်များကို ကြည့်ရှုပါ',
        
        // CTA Section
        ctaTitle: 'သင့်စီးပွားရေးကို ပြောင်းလဲရန် အဆင်သင့်ဖြစ်ပါသလား။',
        ctaDesc: 'ကျွန်ုပ်တို့၏ Telegram bot များနှင့် ကျွမ်းကျင်မှုလမ်းညွှန်မှုများဖြင့် ၎င်းတို့၏လုပ်ဆောင်မှုများကို တော်လှန်ပြောင်းလဲခဲ့သော ကျေနပ်သောဖောက်သည်ထောင်ပေါင်းများစွာနှင့် ပူးပေါင်းပါ။',
        subscribeChannel: 'Channel ကို Subscribe လုပ်ပါ',
        getStarted: 'ယခုစတင်ပါ',
        
        // Pricing Modal
        choosePlan: 'သင့် Bot အစီအစဉ်ကို ရွေးချယ်ပါ',
        oneMonth: '၁ လ',
        sixMonths: '၆ လ',
        oneYear: '၁ နှစ်',
        perMonth: '/လ',
        per6Months: '/၆ လ',
        perYear: '/နှစ်',
        save: 'ချွေတာပါ',
        choosePlanBtn: 'အစီအစဉ်ကို ရွေးချယ်ပါ',
        mostPopular: 'အလူကြိုက်များဆုံး',
        
        // Payment Modal
        completePurchase: 'သင့်ဝယ်ယူမှုကို ပြီးမြောက်ပါ',
        orderSummary: 'အော်ဒါအကျဉ်းချုပ်',
        paymentMethods: 'ငွေပေးချေမှုနည်းလမ်းများ',
        phoneNumber: 'ဖုန်းနံပါတ်',
        emailAddress: 'အီးမေးလ်လိပ်စာ',
        paySecurely: 'လုံခြုံစွာ ငွေပေးချေပါ',
        
        // Features List
        fullBotAccess: 'Bot အပြည့်အစုံ အသုံးပြုခွင့်',
        support247: '၂၄/၇ ထောက်ပံ့မှု',
        basicAnalytics: 'အခြေခံ ခွဲခြမ်းစိတ်ဖြာမှု',
        oneTemplate: 'Bot Template ၁ ခု',
        prioritySupport: '၂၄/၇ ဦးစားပေး ထောက်ပံ့မှု',
        advancedAnalytics: 'အဆင့်မြင့် ခွဲခြမ်းစိတ်ဖြာမှု',
        threeTemplates: 'Bot Template ၃ ခု',
        customBranding: 'စိတ်ကြိုက် အမှတ်တံဆိပ်',
        vipSupport: '၂၄/၇ VIP ထောက်ပံ့မှု',
        premiumAnalytics: 'ပရီမီယံ ခွဲခြမ်းစိတ်ဖြာမှု',
        fiveTemplates: 'Bot Template ၅ ခု',
        apiAccess: 'API အသုံးပြုခွင့်',
        
        // Testimonials
        testimonial1: 'AJ ၏ Telegram bot များက ကျွန်ုပ်တို့၏ ဖောက်သည်ထောက်ပံ့မှုကို ပြောင်းလဲခဲ့ပါသည်။ ကျွန်ုပ်တို့သည် ကြိုးစားအားထုတ်မှု ၉၀% လျှော့ချပြီး မေးခွန်းများ ၅ ဆ ပိုမို ကိုင်တွယ်နေပါသည်။',
        testimonial2: 'သင်ခန်းစာများသည် ရွှေဖြစ်ပါသည်။ ကျွန်ုပ်သည် ၂ ပတ်အတွင်း သုညမှ သူရဲကောင်း ဖြစ်လာခဲ့ပါသည်။ အလွန်အကြံပြုချက်ပေးပါသည်။',
        testimonial3: 'ကျွန်ုပ်တွေ့ခဲ့ရသော အကောင်းဆုံး ရင်းနှီးမြှုပ်နှံမှု ဖြစ်ပါသည်။ Bot များသည် အလွန်ဉာဏ်ရည်ထက်မြက်ပြီး ထောက်ပံ့မှုမှာ ထူးခြားပါသည်။',
        testimonial4: 'AJ ၏ အလိုအလျောက်လုပ်ဆောင်မှုဆိုင်ရာ ကျွမ်းကျင်မှုသည် မတူညီပါ။ ကျွန်ုပ်တို့၏ စီးပွားရေး ထိရောက်မှုသည် ၃၀၀% တိုးတက်ခဲ့ပါသည်။',
        testimonial5: 'မြန်မာဘာသာစကား ထောက်ပံ့မှုသည် အံ့ဩစရာကောင်းပါသည်။ ကျွန်ုပ်တို့၏ ဒေသတွင်း စီးပွားရေး လိုအပ်ချက်များအတွက် ပြီးပြည့်စုံပါသည်။',
        
        // Footer
        footerDesc: 'AI ဖြင့် မောင်းနှင်သော Telegram bot များနှင့် ကျွမ်းကျင်သူ သင်ခန်းစာများဖြင့် စီးပွားရေးများကို အားပေးပါသည်။',
        services: 'ဝန်ဆောင်မှုများ',
        telegramBots: 'Telegram Bot များ',
        youtubeTutorials: 'YouTube သင်ခန်းစာများ',
        consulting: 'အကြံပေးချက်',
        support: 'ထောက်ပံ့မှု',
        company: 'ကုမ္ပဏီ',
        about: 'အကြောင်းအရာ',
        privacy: 'ကိုယ်ရေးကိုယ်တာ',
        terms: 'စည်းမျဉ်းများ',
        contact: 'ဆက်သွယ်ရန်',
        allRightsReserved: 'အခွင့်အရေးအားလုံး ထိန်းသိမ်းထားပါသည်။'
    };
    
    // Update navigation
    updateTextContent('a[href="#home"]', myanmarContent.home);
    updateTextContent('a[href="#features"]', myanmarContent.features);
    updateTextContent('a[href="#pricing"]', myanmarContent.pricing);
    updateTextContent('a[href="#contact"]', myanmarContent.contact);
    
    // Update hero section
    updateHeroContent(myanmarContent);
    
    // Update feature sections
    updateFeatureContent(myanmarContent);
    
    // Update CTA section
    updateCTAContent(myanmarContent);
    
    // Update pricing modal content
    updatePricingModalContent(myanmarContent);
    
            // Update payment modal content
        updatePaymentModalContent(myanmarContent);
        
        // Update testimonials content
        updateTestimonialsContent(myanmarContent);
        
        // Update footer content
        updateFooterContent(myanmarContent);
        
        } catch (error) {
            console.error('Error switching to Myanmar language:', error);
        }
    }

function updateTextContent(selector, text) {
    const element = document.querySelector(selector);
    if (element) {
        element.textContent = text;
    }
}

function updateHeroContent(content) {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.innerHTML = `<span class="gradient-text">AJ Sharing:</span><br>${content.heroTitle}`;
    }
    
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        heroSubtitle.textContent = content.heroSubtitle;
    }
    
    const watchBtn = document.querySelector('.hero-buttons .btn-primary');
    if (watchBtn) {
        watchBtn.innerHTML = `<i class="fab fa-youtube"></i>${content.watchVideos}`;
    }
    
    const tryBotBtn = document.querySelector('.hero-buttons .btn-secondary');
    if (tryBotBtn) {
        tryBotBtn.innerHTML = `<i class="fab fa-telegram"></i>${content.tryBot}`;
    }
}

function updateFeatureContent(content) {
    // Feature 1
    const feature1Title = document.querySelector('.feature-section:first-of-type .feature-title');
    if (feature1Title) feature1Title.textContent = content.aiBots;
    
    const feature1Desc = document.querySelector('.feature-section:first-of-type .feature-description');
    if (feature1Desc) feature1Desc.textContent = content.aiBotsDesc;
    
    // Feature 2
    const feature2Title = document.querySelector('.feature-section:nth-of-type(2) .feature-title');
    if (feature2Title) feature2Title.textContent = content.tutorials;
    
    const feature2Desc = document.querySelector('.feature-section:nth-of-type(2) .feature-description');
    if (feature2Desc) feature2Desc.textContent = content.tutorialsDesc;
    
    // Feature 3
    const feature3Title = document.querySelector('.feature-section:nth-of-type(3) .feature-title');
    if (feature3Title) feature3Title.textContent = content.pricingTitle;
    
    const feature3Desc = document.querySelector('.feature-section:nth-of-type(3) .feature-description');
    if (feature3Desc) feature3Desc.textContent = content.pricingDesc;
    
    const viewPlansBtn = document.querySelector('.feature-section:nth-of-type(3) .btn-outline');
    if (viewPlansBtn) {
        viewPlansBtn.innerHTML = `<i class="fas fa-credit-card"></i>${content.viewPlans}`;
    }
}

function updateCTAContent(content) {
    const ctaTitle = document.querySelector('.cta-title');
    if (ctaTitle) ctaTitle.textContent = content.ctaTitle;
    
    const ctaDesc = document.querySelector('.cta-description');
    if (ctaDesc) ctaDesc.textContent = content.ctaDesc;
    
    const subscribeBtn = document.querySelector('.cta-buttons .btn-primary');
    if (subscribeBtn) {
        subscribeBtn.innerHTML = `<i class="fab fa-youtube"></i>${content.subscribeChannel}`;
    }
    
    const getStartedBtn = document.querySelector('.cta-buttons .btn-secondary');
    if (getStartedBtn) {
        getStartedBtn.innerHTML = `<i class="fab fa-telegram"></i>${content.getStarted}`;
    }
}

function updatePricingModalContent(content) {
    const modalTitle = document.querySelector('#pricingModal .modal-header h2');
    if (modalTitle) modalTitle.textContent = content.choosePlan;
    
    // Update plan titles
    const planTitles = document.querySelectorAll('#pricingModal .pricing-header h3');
    if (planTitles.length >= 3) {
        planTitles[0].textContent = content.oneMonth;
        planTitles[1].textContent = content.sixMonths;
        planTitles[2].textContent = content.oneYear;
    }
    
    // Update periods
    const periods = document.querySelectorAll('#pricingModal .period');
    if (periods.length >= 3) {
        periods[0].textContent = content.perMonth;
        periods[1].textContent = content.per6Months;
        periods[2].textContent = content.perYear;
    }
    
    // Update savings text
    const savings = document.querySelectorAll('#pricingModal .savings');
    savings.forEach(saving => {
        saving.textContent = content.save + ' 14%';
    });
    
    // Update popular badge
    const popularBadge = document.querySelector('#pricingModal .popular-badge');
    if (popularBadge) popularBadge.textContent = content.mostPopular;
    
    // Update buttons
    const planButtons = document.querySelectorAll('#pricingModal .btn-primary');
    planButtons.forEach(btn => {
        btn.textContent = content.choosePlanBtn;
    });
    
    // Update features
    updatePricingFeatures(content);
}

function updatePricingFeatures(content) {
    const featureLists = document.querySelectorAll('#pricingModal .pricing-features');
    
    // 1 Month plan features
    if (featureLists[0]) {
        const features = featureLists[0].querySelectorAll('li');
        if (features.length >= 4) {
            features[0].innerHTML = `<i class="fas fa-check"></i>${content.fullBotAccess}`;
            features[1].innerHTML = `<i class="fas fa-check"></i>${content.support247}`;
            features[2].innerHTML = `<i class="fas fa-check"></i>${content.basicAnalytics}`;
            features[3].innerHTML = `<i class="fas fa-check"></i>${content.oneTemplate}`;
        }
    }
    
    // 6 Months plan features
    if (featureLists[1]) {
        const features = featureLists[1].querySelectorAll('li');
        if (features.length >= 5) {
            features[0].innerHTML = `<i class="fas fa-check"></i>${content.fullBotAccess}`;
            features[1].innerHTML = `<i class="fas fa-check"></i>${content.prioritySupport}`;
            features[2].innerHTML = `<i class="fas fa-check"></i>${content.advancedAnalytics}`;
            features[3].innerHTML = `<i class="fas fa-check"></i>${content.threeTemplates}`;
            features[4].innerHTML = `<i class="fas fa-check"></i>${content.customBranding}`;
        }
    }
    
    // 1 Year plan features
    if (featureLists[2]) {
        const features = featureLists[2].querySelectorAll('li');
        if (features.length >= 6) {
            features[0].innerHTML = `<i class="fas fa-check"></i>${content.fullBotAccess}`;
            features[1].innerHTML = `<i class="fas fa-check"></i>${content.vipSupport}`;
            features[2].innerHTML = `<i class="fas fa-check"></i>${content.premiumAnalytics}`;
            features[3].innerHTML = `<i class="fas fa-check"></i>${content.fiveTemplates}`;
            features[4].innerHTML = `<i class="fas fa-check"></i>${content.customBranding}`;
            features[5].innerHTML = `<i class="fas fa-check"></i>${content.apiAccess}`;
        }
    }
}

function updatePaymentModalContent(content) {
    const modalTitle = document.querySelector('#paymentModal .modal-header h2');
    if (modalTitle) modalTitle.textContent = content.completePurchase;
    
    const orderSummary = document.querySelector('#paymentModal .order-summary h3');
    if (orderSummary) orderSummary.textContent = content.orderSummary;
    
    const paymentMethods = document.querySelector('#paymentModal .payment-methods h3');
    if (paymentMethods) paymentMethods.textContent = content.paymentMethods;
    
    const phoneLabel = document.querySelector('#paymentModal label[for="phone"]');
    if (phoneLabel) phoneLabel.textContent = content.phoneNumber;
    
    const emailLabel = document.querySelector('#paymentModal label[for="email"]');
    if (emailLabel) emailLabel.textContent = content.emailAddress;
    
    const payButton = document.querySelector('#paymentModal .btn-primary');
    if (payButton) {
        payButton.innerHTML = `<i class="fas fa-lock"></i>${content.paySecurely}`;
    }
}

// Update testimonials content
function updateTestimonialsContent(content) {
    const testimonials = document.querySelectorAll('.testimonial[data-index]');
    if (testimonials.length >= 5) {
        const testimonialTexts = testimonials.map(t => t.querySelector('.testimonial-content p'));
        if (testimonialTexts[0]) testimonialTexts[0].textContent = `"${content.testimonial1}"`;
        if (testimonialTexts[1]) testimonialTexts[1].textContent = `"${content.testimonial2}"`;
        if (testimonialTexts[2]) testimonialTexts[2].textContent = `"${content.testimonial3}"`;
        if (testimonialTexts[3]) testimonialTexts[3].textContent = `"${content.testimonial4}"`;
        if (testimonialTexts[4]) testimonialTexts[4].textContent = `"${content.testimonial5}"`;
    }
}

// Update footer content
function updateFooterContent(content) {
    const footerDesc = document.querySelector('.footer-section p');
    if (footerDesc) footerDesc.textContent = content.footerDesc;
    
    const servicesTitle = document.querySelector('.footer-section:nth-child(2) h4');
    if (servicesTitle) servicesTitle.textContent = content.services;
    
    const companyTitle = document.querySelector('.footer-section:nth-child(3) h4');
    if (companyTitle) companyTitle.textContent = content.company;
    
    const contactTitle = document.querySelector('.footer-section:nth-child(4) h4');
    if (contactTitle) contactTitle.textContent = content.contact;
    
    const footerLinks = document.querySelectorAll('.footer-section ul li a');
    if (footerLinks.length >= 8) {
        footerLinks[0].textContent = content.telegramBots;
        footerLinks[1].textContent = content.youtubeTutorials;
        footerLinks[2].textContent = content.consulting;
        footerLinks[3].textContent = content.support;
        footerLinks[4].textContent = content.about;
        footerLinks[5].textContent = content.contact;
        footerLinks[6].textContent = content.privacy;
        footerLinks[7].textContent = content.terms;
    }
    
    const footerBottom = document.querySelector('.footer-bottom p');
    if (footerBottom) {
        footerBottom.innerHTML = `&copy; 2024 AJ Sharing. ${content.allRightsReserved}`;
    }
}

function switchToEnglish() {
    // Switch back to English content
    console.log('Switching to English language');
    
    try {
        // Restore original English content without reloading
        const englishContent = {
            // Hero Section
            heroTitle: 'AJ Sharing: YouTube Tutorials & Telegram Bots',
            heroSubtitle: 'Watch my latest videos, explore powerful Telegram bots, and choose a plan to use the bots for your needs. Transform your business with AI-powered automation that works 24/7.',
            watchVideos: 'Watch Latest Videos',
            tryBot: 'Try Our Bot',
            
            // Navigation
            home: 'Home',
            features: 'Features',
            pricing: 'Pricing',
            contact: 'Contact',
            
            // Features
            aiBots: 'AI-Powered Telegram Bots',
            aiBotsDesc: 'Experience the future of automation with our intelligent Telegram bots. From customer service to lead generation, our bots handle everything while you focus on growing your business.',
            tutorials: 'Expert YouTube Tutorials',
            tutorialsDesc: 'Learn from the best with our comprehensive YouTube tutorials. From beginner basics to advanced automation techniques, we\'ve got you covered with step-by-step guidance.',
            pricingTitle: 'Flexible Pricing Plans',
            pricingDesc: 'Choose the perfect plan for your business needs. From startups to enterprise solutions, we offer scalable pricing that grows with your success.',
            viewPlans: 'View Plans',
            
            // CTA Section
            ctaTitle: 'Ready to Transform Your Business?',
            ctaDesc: 'Join thousands of satisfied clients who have revolutionized their operations with our Telegram bots and expert guidance. Start your journey today!',
            subscribeChannel: 'Subscribe to Channel',
            getStarted: 'Get Started Now',
            
            // Pricing Modal
            choosePlan: 'Choose Your Bot Plan',
            oneMonth: '1 Month',
            sixMonths: '6 Months',
            oneYear: '1 Year',
            perMonth: '/month',
            per6Months: '/6 months',
            perYear: '/year',
            save: 'Save',
            choosePlanBtn: 'Choose Plan',
            mostPopular: 'Most Popular',
            
            // Payment Modal
            completePurchase: 'Complete Your Purchase',
            orderSummary: 'Order Summary',
            paymentMethods: 'Payment Methods',
            phoneNumber: 'Phone Number',
            emailAddress: 'Email Address',
            paySecurely: 'Pay Securely',
            
                    // Features List
        fullBotAccess: 'Full Bot Access',
        support247: '24/7 Support',
        basicAnalytics: 'Basic Analytics',
        oneTemplate: '1 Bot Template',
        prioritySupport: '24/7 Priority Support',
        advancedAnalytics: 'Advanced Analytics',
        threeTemplates: '3 Bot Templates',
        customBranding: 'Custom Branding',
        vipSupport: '24/7 VIP Support',
        premiumAnalytics: 'Premium Analytics',
        fiveTemplates: '5 Bot Templates',
        apiAccess: 'API Access',
        
        // Testimonials
        testimonial1: 'AJ\'s Telegram bots transformed our customer service. We\'re handling 5x more inquiries with 90% less effort!',
        testimonial2: 'The tutorials are gold! I went from zero to hero in just 2 weeks. Highly recommended!',
        testimonial3: 'Best investment I\'ve made this year! The bots are incredibly smart and the support is outstanding.',
        testimonial4: 'AJ\'s expertise in automation is unmatched. Our business efficiency increased by 300%!',
        testimonial5: 'The Myanmar language support is fantastic! Perfect for our local business needs.',
        
        // Footer
        footerDesc: 'Empowering businesses with AI-powered Telegram bots and expert tutorials.',
        services: 'Services',
        telegramBots: 'Telegram Bots',
        youtubeTutorials: 'YouTube Tutorials',
        consulting: 'Consulting',
        support: 'Support',
        company: 'Company',
        about: 'About',
        privacy: 'Privacy',
        terms: 'Terms',
        contact: 'Contact',
        allRightsReserved: 'All rights reserved.'
        };
        
        // Update navigation
        updateTextContent('a[href="#home"]', englishContent.home);
        updateTextContent('a[href="#features"]', englishContent.features);
        updateTextContent('a[href="#pricing"]', englishContent.pricing);
        updateTextContent('a[href="#contact"]', englishContent.contact);
        
        // Update hero section
        updateHeroContent(englishContent);
        
        // Update feature sections
        updateFeatureContent(englishContent);
        
        // Update CTA section
        updateCTAContent(englishContent);
        
        // Update pricing modal content
        updatePricingModalContent(englishContent);
        
        // Update payment modal content
        updatePaymentModalContent(englishContent);
        
        // Update testimonials content
        updateTestimonialsContent(englishContent);
        
        // Update footer content
        updateFooterContent(englishContent);
        
        console.log('Switched to English successfully');
    } catch (error) {
        console.error('Error switching to English language:', error);
    }
}

// Pricing and Payment System
let selectedPlan = null;
let selectedPaymentMethod = null;

// Open pricing modal
function openPricingModal() {
    const modal = document.getElementById('pricingModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Pricing modal opened');
    } else {
        console.error('Pricing modal not found');
    }
}

// Close pricing modal
function closePricingModal() {
    const modal = document.getElementById('pricingModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('Pricing modal closed');
    } else {
        console.error('Pricing modal not found');
    }
}

// Select a plan
function selectPlan(planType, price) {
    try {
        selectedPlan = { type: planType, price: price };
        
        // Update payment modal with selected plan
        const planNames = {
            '1month': '1 Month Plan',
            '6months': '6 Months Plan',
            '1year': '1 Year Plan'
        };
        
        const planNameElement = document.getElementById('selectedPlanName');
        const planPriceElement = document.getElementById('selectedPlanPrice');
        const totalAmountElement = document.getElementById('totalAmount');
        
        if (planNameElement) planNameElement.textContent = planNames[planType];
        if (planPriceElement) planPriceElement.textContent = `$${price}`;
        if (totalAmountElement) totalAmountElement.textContent = `$${price}`;
        
        // Close pricing modal and open payment modal
        closePricingModal();
        openPaymentModal();
        
        console.log('Plan selected:', planType, 'Price:', price);
    } catch (error) {
        console.error('Error selecting plan:', error);
    }
}

// Open payment modal
function openPaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        console.log('Payment modal opened');
    } else {
        console.error('Payment modal not found');
    }
}

// Close payment modal
function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        console.log('Payment modal closed');
        
        // Reset selections
        selectedPlan = null;
        selectedPaymentMethod = null;
        
        // Remove selected class from payment options
        document.querySelectorAll('.payment-option').forEach(option => {
            option.classList.remove('selected');
        });
    } else {
        console.error('Payment modal not found');
    }
}

// Select payment method
function selectPayment(method) {
    try {
        selectedPaymentMethod = method;
        
        // Remove selected class from all options
        document.querySelectorAll('.payment-option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        event.currentTarget.classList.add('selected');
        
        // Show account details
        showAccountDetails(method);
        
        console.log('Payment method selected:', method);
    } catch (error) {
        console.error('Error selecting payment method:', error);
    }
}

// Show account details based on selected payment method
function showAccountDetails(method) {
    try {
        const accountDetails = document.getElementById('accountDetails');
        const kbzDetails = document.getElementById('kbzDetails');
        const waveDetails = document.getElementById('waveDetails');
        const bankDetails = document.getElementById('bankDetails');
        
        if (!accountDetails || !kbzDetails || !waveDetails || !bankDetails) {
            console.error('Account details elements not found');
            return;
        }
        
        // Hide all account details first
        kbzDetails.style.display = 'none';
        waveDetails.style.display = 'none';
        bankDetails.style.display = 'none';
        
        // Show account details based on method
        switch(method) {
            case 'kbz':
                kbzDetails.style.display = 'block';
                updateAccountInfo('kbz');
                break;
            case 'wave':
                waveDetails.style.display = 'block';
                updateAccountInfo('wave');
                break;
            case 'bank':
                bankDetails.style.display = 'block';
                updateAccountInfo('bank');
                break;
            default:
                console.error('Unknown payment method:', method);
        }
        
        console.log('Account details shown for method:', method);
    } catch (error) {
        console.error('Error showing account details:', error);
    }
    
    accountDetails.style.display = 'block';
}

// Update account information from config
function updateAccountInfo(method) {
    try {
        if (typeof CONFIG !== 'undefined' && CONFIG.payment) {
            const paymentInfo = CONFIG.payment[method];
            
            if (!paymentInfo) {
                console.error('Payment info not found for method:', method);
                return;
            }
            
            if (method === 'kbz' || method === 'wave') {
                const phoneElement = document.querySelector(`#${method}Details .value`);
                const copyBtn = document.querySelector(`#${method}Details .copy-btn`);
                
                if (phoneElement && paymentInfo.phone) {
                    phoneElement.textContent = paymentInfo.phone;
                    if (copyBtn) {
                        copyBtn.onclick = () => copyToClipboard(paymentInfo.phone);
                    }
                }
            } else if (method === 'bank') {
                const accountNumberElement = document.querySelector('#bankDetails .value');
                const copyBtn = document.querySelector('#bankDetails .copy-btn');
                
                if (accountNumberElement && paymentInfo.accountNumber) {
                    accountNumberElement.textContent = paymentInfo.accountNumber;
                    if (copyBtn) {
                        copyBtn.onclick = () => copyToClipboard(paymentInfo.accountNumber);
                    }
                }
            }
            
            console.log('Account info updated for method:', method);
        } else {
            console.error('CONFIG or CONFIG.payment not found');
        }
    } catch (error) {
        console.error('Error updating account info:', error);
    }
}

// Copy to clipboard function
function copyToClipboard(text) {
    try {
        navigator.clipboard.writeText(text).then(function() {
            // Show success message
            const button = event.target.closest('.copy-btn');
            if (button) {
                const originalHTML = button.innerHTML;
                button.innerHTML = '<i class="fas fa-check"></i>';
                button.style.background = '#00d4aa';
                
                setTimeout(() => {
                    button.innerHTML = originalHTML;
                    button.style.background = '';
                }, 2000);
            }
            console.log('Text copied to clipboard:', text);
        }).catch(function(err) {
            console.error('Failed to copy text to clipboard:', err);
            alert('Failed to copy to clipboard. Please copy manually.');
        });
    } catch (error) {
        console.error('Error in copyToClipboard:', error);
        alert('Failed to copy to clipboard. Please copy manually.');
    }
}

// File upload preview
document.addEventListener('DOMContentLoaded', function() {
    const fileInput = document.getElementById('screenshot');
    const preview = document.getElementById('preview');
    const previewImg = document.getElementById('previewImg');
    
    if (fileInput && preview && previewImg) {
        fileInput.addEventListener('change', function(e) {
            try {
                const file = e.target.files[0];
                if (file) {
                    // Check file size (max 5MB)
                    if (file.size > 5 * 1024 * 1024) {
                        alert('File size must be less than 5MB');
                        fileInput.value = '';
                        return;
                    }
                    
                    // Check file type
                    if (!file.type.startsWith('image/')) {
                        alert('Please select an image file');
                        fileInput.value = '';
                        return;
                    }
                    
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        previewImg.src = e.target.result;
                        preview.style.display = 'block';
                        console.log('Image preview loaded');
                    };
                    reader.onerror = function() {
                        console.error('Error reading file');
                        alert('Error reading file. Please try again.');
                    };
                    reader.readAsDataURL(file);
                }
            } catch (error) {
                console.error('Error handling file upload:', error);
                alert('Error uploading file. Please try again.');
            }
        });
    } else {
        console.error('File upload elements not found');
    }
});

// Remove image function
function removeImage() {
    try {
        const fileInput = document.getElementById('screenshot');
        const preview = document.getElementById('preview');
        
        if (fileInput) fileInput.value = '';
        if (preview) preview.style.display = 'none';
        
        console.log('Image removed');
    } catch (error) {
        console.error('Error removing image:', error);
    }
}

// Process payment
function processPayment() {
    try {
        const phone = document.getElementById('phone').value;
        const email = document.getElementById('email').value;
        const screenshot = document.getElementById('screenshot').files[0];
        
        if (!phone || !email) {
            alert('Please fill in all required fields.');
            return;
        }
        
        if (!selectedPaymentMethod) {
            alert('Please select a payment method.');
            return;
        }
        
        if (!selectedPlan) {
            alert('No plan selected. Please try again.');
            return;
        }
        
        if (!screenshot) {
            alert('Please upload a payment screenshot.');
            return;
        }
        
        // Show loading state
        const payButton = event.target;
        const originalText = payButton.innerHTML;
        payButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        payButton.disabled = true;
        
        // Send to your personal accounts
        sendToPersonalAccounts(phone, email, selectedPlan, selectedPaymentMethod, screenshot);
        
        // Simulate processing delay
        setTimeout(() => {
            try {
                // Show success message
                alert(`Payment proof sent successfully! We will verify your payment and activate your bot access within 24 hours. You will receive confirmation at ${email}.`);
                
                // Reset form
                const phoneInput = document.getElementById('phone');
                const emailInput = document.getElementById('email');
                const screenshotInput = document.getElementById('screenshot');
                const preview = document.getElementById('preview');
                
                if (phoneInput) phoneInput.value = '';
                if (emailInput) emailInput.value = '';
                if (screenshotInput) screenshotInput.value = '';
                if (preview) preview.style.display = 'none';
                
                // Close modal
                closePaymentModal();
                
                // Reset button
                payButton.innerHTML = originalText;
                payButton.disabled = false;
                
                console.log('Payment processed successfully');
            } catch (error) {
                console.error('Error in payment processing timeout:', error);
                payButton.innerHTML = originalText;
                payButton.disabled = false;
            }
        }, 2000);
        
        console.log('Payment processing started');
    } catch (error) {
        console.error('Error processing payment:', error);
        alert('An error occurred while processing your payment. Please try again.');
    }
}

// Send payment information to personal accounts
function sendToPersonalAccounts(phone, email, plan, paymentMethod, screenshot) {
    try {
        // Get your personal contact information from config
        const personalContact = window.config?.personalContact || {
            telegram: 'https://t.me/your_username',
            email: 'your@email.com',
            whatsapp: 'https://wa.me/your_phone_number'
        };
        
        // Create message content
        const message = `🔔 New Payment Proof Received!
        
📱 Customer Phone: ${phone}
📧 Customer Email: ${email}
💳 Selected Plan: ${plan}
💳 Payment Method: ${paymentMethod}
📸 Screenshot: ${screenshot ? 'Attached' : 'Not provided'}

⏰ Received: ${new Date().toLocaleString()}`;
        
        // Open your personal contact channels
        if (personalContact.telegram) {
            const telegramUrl = `${personalContact.telegram}?text=${encodeURIComponent(message)}`;
            window.open(telegramUrl, '_blank');
        }
        
        if (personalContact.email) {
            const emailUrl = `mailto:${personalContact.email}?subject=Payment Proof - ${plan}&body=${encodeURIComponent(message)}`;
            window.open(emailUrl, '_blank');
        }
        
        if (personalContact.whatsapp) {
            const whatsappUrl = `${personalContact.whatsapp}?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank');
        }
        
        console.log('Payment information sent to personal accounts');
    } catch (error) {
        console.error('Error sending to personal accounts:', error);
    }
}

// Close modals when clicking outside
window.addEventListener('click', function(event) {
    const pricingModal = document.getElementById('pricingModal');
    const paymentModal = document.getElementById('paymentModal');
    
    if (event.target === pricingModal) {
        closePricingModal();
    }
    
    if (event.target === paymentModal) {
        closePaymentModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closePricingModal();
        closePaymentModal();
    }
});

// Testimonials Slider - New Fade Style
let currentTestimonialIndex = 0;
let autoSlideInterval = null;
let totalTestimonials = 0;

// Show specific testimonial
function showTestimonial(index) {
    try {
        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.dot');
        
        if (!testimonials || testimonials.length === 0) {
            console.log('No testimonials found');
            return;
        }
        
        // Hide all testimonials
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        // Remove active class from all dots
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show selected testimonial
        if (testimonials[index]) {
            testimonials[index].classList.add('active');
        }
        
        // Activate corresponding dot
        if (dots[index]) {
            dots[index].classList.add('active');
        }
        
        currentTestimonialIndex = index;
        console.log('Showing testimonial:', index + 1);
    } catch (error) {
        console.error('Error showing testimonial:', error);
    }
}

// Next testimonial
function nextTestimonial() {
    const nextIndex = (currentTestimonialIndex + 1) % totalTestimonials;
    showTestimonial(nextIndex);
}

// Previous testimonial
function prevTestimonial() {
    const prevIndex = currentTestimonialIndex === 0 ? totalTestimonials - 1 : currentTestimonialIndex - 1;
    showTestimonial(prevIndex);
}

// Go to specific testimonial
function goToTestimonial(index) {
    showTestimonial(index);
}

// Auto-slide testimonials
function autoSlideTestimonials() {
    nextTestimonial();
}

// Initialize testimonials slider
function initTestimonialsSlider() {
    try {
        // Clear any existing interval first
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
        
        const testimonials = document.querySelectorAll('.testimonial');
        const dots = document.querySelectorAll('.dot');
        
        if (!testimonials || testimonials.length === 0) {
            console.log('No testimonials found');
            return;
        }
        
        totalTestimonials = testimonials.length;
        currentTestimonialIndex = 0;
        
        // Show first testimonial
        showTestimonial(0);
        
        // Start auto-sliding after a short delay
        setTimeout(() => {
            autoSlideInterval = setInterval(autoSlideTestimonials, 5000);
            console.log('Auto-sliding started with', totalTestimonials, 'testimonials');
        }, 1000);
        
        // Pause auto-sliding on hover
        const testimonialsContainer = document.querySelector('.testimonials-container');
        if (testimonialsContainer) {
            testimonialsContainer.addEventListener('mouseenter', function() {
                if (autoSlideInterval) {
                    clearInterval(autoSlideInterval);
                    autoSlideInterval = null;
                    console.log('Auto-sliding paused');
                }
            });
            
            testimonialsContainer.addEventListener('mouseleave', function() {
                if (!autoSlideInterval) {
                    autoSlideInterval = setInterval(autoSlideTestimonials, 5000);
                    console.log('Auto-sliding resumed');
                }
            });
        }
        
        console.log('Testimonials slider initialized with', totalTestimonials, 'testimonials');
    } catch (error) {
        console.error('Error initializing testimonials slider:', error);
    }
}
