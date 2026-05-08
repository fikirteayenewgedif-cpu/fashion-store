// Collections functionality for Ethiopian Cultural Collections

document.addEventListener('DOMContentLoaded', function() {
    initializeCollections();
});

function initializeCollections() {
    // Add click handlers for collection items
    const collectionItems = document.querySelectorAll('.collection-item');
    
    collectionItems.forEach(item => {
        // Handle click events
        item.addEventListener('click', function(e) {
            // Don't trigger if clicking on a button inside
            if (e.target.tagName === 'A' || e.target.closest('a')) {
                return;
            }
            
            // Get the href from the onclick attribute or data attribute
            const href = this.getAttribute('onclick')?.match(/window\.location\.href='([^']+)'/)?.[1];
            if (href) {
                window.location.href = href;
            }
        });
        
        // Add hover effects
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
    
    // Add smooth scrolling for collection buttons
    const collectionButtons = document.querySelectorAll('.btn-collection');
    
    collectionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const href = this.getAttribute('href');
            if (href) {
                // Add loading state
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
                
                // Simulate loading and redirect
                setTimeout(() => {
                    window.location.href = href;
                }, 500);
            }
        });
    });
    
    // Add keyboard navigation
    collectionItems.forEach((item, index) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `View ${item.querySelector('h3')?.textContent || 'collection'}`);
        
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add intersection observer for animations
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        collectionItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(30px)';
            item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(item);
        });
    }
}

// Ethiopian cultural information
const ethiopianCollections = {
    wedding: {
        title: 'Ethiopian Wedding Collection',
        amharic: 'የሰርግ ስብስብ',
        description: 'Traditional Ethiopian wedding attire featuring intricate embroidery, cultural patterns, and ceremonial designs',
        features: [
            'Habesha Kemis with traditional embroidery',
            'Netela (traditional shawl) with decorative borders',
            'Cultural jewelry and accessories',
            'Custom color combinations',
            'Hand-woven fabrics'
        ]
    },
    holiday: {
        title: 'Ethiopian Holiday Collection',
        amharic: 'የበዓል ስብስብ',
        description: 'Festive attire for Ethiopian holidays including Timkat, Meskel, Ethiopian New Year, and other celebrations',
        features: [
            'Timkat ceremonial wear',
            'Meskel festival outfits',
            'Ethiopian New Year attire',
            'Christmas and Easter wear',
            'Cultural celebration dresses'
        ]
    },
    cultural: {
        title: 'Ethiopian Cultural Events',
        amharic: 'ባህላዊ ዝግጅቶች',
        description: 'Traditional Ethiopian cultural wear for ceremonies, cultural events, and special occasions',
        features: [
            'Coffee ceremony attire',
            'Cultural dance costumes',
            'Traditional business wear',
            'Ceremonial robes',
            'Regional traditional styles'
        ]
    }
};

// Function to get collection information
function getCollectionInfo(collectionType) {
    return ethiopianCollections[collectionType] || null;
}

// Function to display collection details (can be used in modals or detail pages)
function displayCollectionDetails(collectionType) {
    const info = getCollectionInfo(collectionType);
    if (!info) return;
    
    console.log(`Collection: ${info.title} (${info.amharic})`);
    console.log(`Description: ${info.description}`);
    console.log('Features:', info.features);
}

// Export functions for use in other scripts
window.CollectionsManager = {
    getCollectionInfo,
    displayCollectionDetails,
    ethiopianCollections
};