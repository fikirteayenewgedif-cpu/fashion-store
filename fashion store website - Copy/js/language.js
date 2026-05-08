// Bilingual Language Switcher for Meqenet Website
// Supports English and Amharic languages

class LanguageSwitcher {
    constructor() {
        this.currentLang = localStorage.getItem('meqenet_language') || 'en';
        this.init();
    }

    init() {
        // Set initial language
        this.setLanguage(this.currentLang);
        
        // Add event listeners to language buttons
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const lang = e.target.getAttribute('data-lang');
                this.switchLanguage(lang);
            });
        });

        // Update active button
        this.updateActiveButton();
    }

    switchLanguage(lang) {
        if (lang === this.currentLang) return;
        
        this.currentLang = lang;
        localStorage.setItem('meqenet_language', lang);
        
        this.setLanguage(lang);
        this.updateActiveButton();
        this.updatePageDirection();
        
        // Trigger custom event for other components
        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: lang }
        }));
    }

    setLanguage(lang) {
        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('data-lang', lang);
        
        // Update all elements with data-en and data-am attributes
        const elements = document.querySelectorAll('[data-en][data-am]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text) {
                // Handle different element types
                if (element.tagName === 'INPUT' && element.type === 'submit') {
                    element.value = text;
                } else if (element.tagName === 'INPUT' && element.placeholder) {
                    element.placeholder = text;
                } else if (element.tagName === 'OPTION') {
                    element.textContent = text;
                } else {
                    element.textContent = text;
                }
            }
        });

        // Update page title
        this.updatePageTitle(lang);
        
        // Update body class for styling
        document.body.className = document.body.className.replace(/lang-\w+/g, '');
        document.body.classList.add(`lang-${lang}`);
    }

    updatePageTitle(lang) {
        const titleTranslations = {
            'index.html': {
                en: 'Meqenet - Ethiopian Custom Tailoring',
                am: 'መቀነት - የኢትዮጵያ ልብስ ስፌት'
            },
            'women.html': {
                en: 'Women\'s Collection - Meqenet',
                am: 'የሴቶች ስብስብ - መቀነት'
            },
            'men.html': {
                en: 'Men\'s Collection - Meqenet',
                am: 'የወንዶች ስብስብ - መቀነት'
            },
            'children.html': {
                en: 'Children\'s Collection - Meqenet',
                am: 'የልጆች ስብስብ - መቀነት'
            },
            'jewelry.html': {
                en: 'Ethiopian Jewelry Collection - Meqenet',
                am: 'የኢትዮጵያ ጌጣጌጥ ስብስብ - መቀነት'
            },
            'wedding.html': {
                en: 'Ethiopian Wedding Collection - Meqenet',
                am: 'የኢትዮጵያ ሰርግ ስብስብ - መቀነት'
            },
            'holiday.html': {
                en: 'Ethiopian Holiday Collection - Meqenet',
                am: 'የኢትዮጵያ በዓል ስብስብ - መቀነት'
            },
            'cultural.html': {
                en: 'Ethiopian Cultural Events Collection - Meqenet',
                am: 'የኢትዮጵያ ባህላዊ ዝግጅቶች ስብስብ - መቀነት'
            },
            'custom-design.html': {
                en: 'Custom Design - Meqenet',
                am: 'ልዩ ዲዛይን - መቀነት'
            },
            'measurements.html': {
                en: 'Body Measurements - Meqenet',
                am: 'የሰውነት መለኪያ - መቀነት'
            },
            'trending.html': {
                en: 'Trending Ethiopian Fashion - Meqenet',
                am: 'ዘመናዊ የኢትዮጵያ ፋሽን - መቀነት'
            },
            'faq.html': {
                en: 'FAQ - Meqenet',
                am: 'ጥያቄዎች - መቀነት'
            },
            'feedback.html': {
                en: 'Customer Feedback - Meqenet',
                am: 'የደንበኞች አስተያየት - መቀነት'
            },
            'payment.html': {
                en: 'Payment - Meqenet',
                am: 'ክፍያ - መቀነት'
            },
            'login.html': {
                en: 'Login - Meqenet',
                am: 'ግባ - መቀነት'
            },
            'register.html': {
                en: 'Register - Meqenet',
                am: 'ተመዝገብ - መቀነት'
            }
        };

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const pageTranslations = titleTranslations[currentPage];
        
        if (pageTranslations && pageTranslations[lang]) {
            document.title = pageTranslations[lang];
        }
    }

    updateActiveButton() {
        const langButtons = document.querySelectorAll('.lang-btn');
        langButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-lang') === this.currentLang) {
                btn.classList.add('active');
            }
        });
    }

    updatePageDirection() {
        // Amharic is left-to-right, but we might want different styling
        if (this.currentLang === 'am') {
            document.documentElement.setAttribute('dir', 'ltr');
            document.body.classList.add('amharic-mode');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
            document.body.classList.remove('amharic-mode');
        }
    }

    getCurrentLanguage() {
        return this.currentLang;
    }

    // Method to add translations dynamically
    addTranslation(element, enText, amText) {
        element.setAttribute('data-en', enText);
        element.setAttribute('data-am', amText);
        
        // Apply current language
        const text = this.currentLang === 'en' ? enText : amText;
        if (element.tagName === 'INPUT' && element.type === 'submit') {
            element.value = text;
        } else if (element.tagName === 'INPUT' && element.placeholder) {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    }

    // Method to get translated text
    getText(enText, amText) {
        return this.currentLang === 'en' ? enText : amText;
    }
}

// Translation data for dynamic content
const translations = {
    // Common UI elements
    loading: {
        en: 'Loading...',
        am: 'እየጫነ ነው...'
    },
    error: {
        en: 'Error',
        am: 'ስህተት'
    },
    success: {
        en: 'Success',
        am: 'ተሳክቷል'
    },
    cancel: {
        en: 'Cancel',
        am: 'ሰርዝ'
    },
    save: {
        en: 'Save',
        am: 'አስቀምጥ'
    },
    edit: {
        en: 'Edit',
        am: 'አርም'
    },
    delete: {
        en: 'Delete',
        am: 'ሰርዝ'
    },
    confirm: {
        en: 'Confirm',
        am: 'አረጋግጥ'
    },
    
    // Form elements
    required: {
        en: 'This field is required',
        am: 'ይህ መስክ አስፈላጊ ነው'
    },
    invalidEmail: {
        en: 'Please enter a valid email address',
        am: 'እባክዎ ትክክለኛ የኢሜይል አድራሻ ያስገቡ'
    },
    passwordMismatch: {
        en: 'Passwords do not match',
        am: 'የይለፍ ቃሎች አይዛመዱም'
    },
    
    // Notifications
    itemAdded: {
        en: 'Item added to cart!',
        am: 'እቃው ወደ ጋሪ ተጨምሯል!'
    },
    itemRemoved: {
        en: 'Item removed from cart!',
        am: 'እቃው ከጋሪ ተወግዷል!'
    },
    measurementsSaved: {
        en: 'Measurements saved successfully!',
        am: 'መለኪያዎች በተሳካ ሁኔታ ተቀምጠዋል!'
    },
    
    // Months for date formatting
    months: {
        en: ['January', 'February', 'March', 'April', 'May', 'June', 
             'July', 'August', 'September', 'October', 'November', 'December'],
        am: ['ጃንዋሪ', 'ፌብሩዋሪ', 'ማርች', 'ኤፕሪል', 'ሜይ', 'ጁን',
             'ጁላይ', 'ኦገስት', 'ሴፕቴምበር', 'ኦክቶበር', 'ኖቬምበር', 'ዲሴምበር']
    },
    
    // Days of week
    days: {
        en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        am: ['እሑድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳመ']
    }
};

// Helper function to get translation
function t(key, lang = null) {
    const currentLang = lang || (window.languageSwitcher ? window.languageSwitcher.getCurrentLanguage() : 'en');
    return translations[key] ? translations[key][currentLang] : key;
}

// Helper function to format dates in current language
function formatDate(date, lang = null) {
    const currentLang = lang || (window.languageSwitcher ? window.languageSwitcher.getCurrentLanguage() : 'en');
    const dateObj = new Date(date);
    const months = translations.months[currentLang];
    const day = dateObj.getDate();
    const month = months[dateObj.getMonth()];
    const year = dateObj.getFullYear();
    
    if (currentLang === 'am') {
        return `${day} ${month} ${year}`;
    } else {
        return `${month} ${day}, ${year}`;
    }
}

// Initialize language switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.languageSwitcher = new LanguageSwitcher();
    
    // Update any dynamic content that might have been added
    setTimeout(() => {
        window.languageSwitcher.setLanguage(window.languageSwitcher.getCurrentLanguage());
    }, 100);
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LanguageSwitcher, translations, t, formatDate };
}