// Configuration file for AJ Sharing Website
// Update these links with your actual URLs

const CONFIG = {
    // YouTube Channel Link
    // Replace with your actual YouTube channel URL
    youtube: {
        channel: "https://www.youtube.com/@your-channel",
        subscribe: "https://www.youtube.com/@your-channel?sub_confirmation=1"
    },
    
    // Telegram Bot Links
    // Replace with your actual Telegram bot username
    telegram: {
        bot: "https://t.me/your-bot-username",
        channel: "https://t.me/your-channel",
        group: "https://t.me/your-group"
    },
    
    // Social Media Links
    social: {
        twitter: "https://twitter.com/your-username",
        linkedin: "https://linkedin.com/in/your-profile",
        facebook: "https://facebook.com/your-page",
        instagram: "https://instagram.com/your-username"
    },
    
    // Contact Information
    contact: {
        email: "hello@ajsharing.com",
        phone: "+1 (555) 123-4567",
        website: "https://ajsharing.com"
    },
    
    // Payment Account Details
    payment: {
        kbz: {
            phone: "09XXXXXXXXX", // Replace with your actual KBZ Pay number
            name: "AJ Sharing"
        },
        wave: {
            phone: "09XXXXXXXXX", // Replace with your actual Wave Money number
            name: "AJ Sharing"
        },
        bank: {
            bankName: "KBZ Bank",
            accountNumber: "1234567890", // Replace with your actual account number
            accountName: "AJ Sharing"
        }
    },
    
    // Language Settings
    languages: {
        default: "en",
        supported: ["en", "my"]
    },
    
    // Personal Contact Information for Payment Proofs
    // Replace with your actual personal contact details
    personalContact: {
        telegram: "https://t.me/your_username", // Replace with your Telegram username
        email: "your@email.com", // Replace with your personal email
        whatsapp: "https://wa.me/your_phone_number" // Replace with your WhatsApp number
    }
};

// Function to update all links on the page
function updateLinks() {
    // Update YouTube links
    const youtubeLinks = document.querySelectorAll('a[href*="youtube.com"]');
    youtubeLinks.forEach(link => {
        if (link.textContent.includes('Subscribe') || link.textContent.includes('Channel')) {
            link.href = CONFIG.youtube.subscribe;
        } else {
            link.href = CONFIG.youtube.channel;
        }
    });
    
    // Update Telegram links
    const telegramLinks = document.querySelectorAll('a[href*="t.me"]');
    telegramLinks.forEach(link => {
        if (link.textContent.includes('Bot') || link.textContent.includes('Try')) {
            link.href = CONFIG.telegram.bot;
        } else {
            link.href = CONFIG.telegram.channel;
        }
    });
    
    // Update social media links
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        const icon = link.querySelector('i');
        if (icon) {
            if (icon.classList.contains('fa-youtube')) {
                link.href = CONFIG.youtube.channel;
            } else if (icon.classList.contains('fa-telegram')) {
                link.href = CONFIG.telegram.bot;
            } else if (icon.classList.contains('fa-twitter')) {
                link.href = CONFIG.social.twitter;
            } else if (icon.classList.contains('fa-linkedin')) {
                link.href = CONFIG.social.linkedin;
            }
        }
    });
    
    // Update contact information
    const emailLinks = document.querySelectorAll('a[href^="mailto:"]');
    emailLinks.forEach(link => {
        link.href = `mailto:${CONFIG.contact.email}`;
    });
    
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.href = `tel:${CONFIG.contact.phone}`;
    });
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateLinks();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
