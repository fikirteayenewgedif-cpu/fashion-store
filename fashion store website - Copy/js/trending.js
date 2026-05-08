// Trending Styles JavaScript - Filtering and Wishlist functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeTrendingPage();
});

function initializeTrendingPage() {
    // Initialize filter tabs
    initializeFilterTabs();
    
    // Initialize newsletter form
    initializeNewsletterForm();
    
    // Initialize wishlist functionality
    initializeWishlist();
}

function initializeFilterTabs() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const trendCards = document.querySelectorAll('.trend-card');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter trend cards
            filterTrendCards(filter, trendCards);
        });
    });
}

function filterTrendCards(filter, cards) {
    cards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filter === 'all' || category === filter) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.5s ease';
        } else {
            card.style.display = 'none';
        }
    });
}

function initializeNewsletterForm() {
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulate newsletter subscription
            showNotification('Successfully subscribed to Ethiopian fashion trends!', 'success');
            
            // Reset form
            this.reset();
        });
    }
}

function initializeWishlist() {
    // Load existing wishlist from localStorage
    loadWishlist();
}

function saveToWishlist(trendId) {
    let wishlist = JSON.parse(localStorage.getItem('trendWishlist') || '[]');
    
    // Check if already in wishlist
    if (wishlist.includes(trendId)) {
        showNotification('This trend is already in your wishlist!', 'info');
        return;
    }
    
    // Add to wishlist
    wishlist.push(trendId);
    localStorage.setItem('trendWishlist', JSON.stringify(wishlist));
    
    // Update UI
    updateWishlistButton(trendId, true);
    showNotification('Trend added to your wishlist!', 'success');
}

function removeFromWishlist(trendId) {
    let wishlist = JSON.parse(localStorage.getItem('trendWishlist') || '[]');
    
    // Remove from wishlist
    wishlist = wishlist.filter(id => id !== trendId);
    localStorage.setItem('trendWishlist', JSON.stringify(wishlist));
    
    // Update UI
    updateWishlistButton(trendId, false);
    showNotification('Trend removed from wishlist!', 'info');
}

function updateWishlistButton(trendId, inWishlist) {
    const buttons = document.querySelectorAll(`button[onclick="saveToWishlist('${trendId}')"]`);
    
    buttons.forEach(button => {
        if (inWishlist) {
            button.textContent = getCurrentLanguage() === 'am' ? 'ከምኞት ዝርዝር አስወግድ' : 'Remove from Wishlist';
            button.onclick = () => removeFromWishlist(trendId);
            button.classList.add('in-wishlist');
        } else {
            button.textContent = getCurrentLanguage() === 'am' ? 'ወደ ምኞት ዝርዝር አስቀምጥ' : 'Save to Wishlist';
            button.onclick = () => saveToWishlist(trendId);
            button.classList.remove('in-wishlist');
        }
    });
}

function loadWishlist() {
    const wishlist = JSON.parse(localStorage.getItem('trendWishlist') || '[]');
    
    wishlist.forEach(trendId => {
        updateWishlistButton(trendId, true);
    });
}

function getCurrentLanguage() {
    return document.documentElement.getAttribute('data-lang') || 'en';
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}

// Add CSS animation for fade in effect
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .in-wishlist {
        background: var(--warm-gold) !important;
        color: white !important;
        border-color: var(--warm-gold) !important;
    }
`;
document.head.appendChild(style);