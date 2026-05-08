// Product Actions JavaScript - Quick View and Customize functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize product action buttons
    initializeProductButtons();
});

function initializeProductButtons() {
    // Quick View buttons
    const quickViewButtons = document.querySelectorAll('.btn-quick-view');
    quickViewButtons.forEach(button => {
        button.addEventListener('click', handleQuickView);
    });

    // Customize buttons
    const customizeButtons = document.querySelectorAll('.btn-customize');
    customizeButtons.forEach(button => {
        button.addEventListener('click', handleCustomize);
    });
}

function handleQuickView(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const productCard = event.target.closest('.product-card');
    const productName = productCard.querySelector('h3').textContent;
    const productPrice = productCard.querySelector('.product-price').textContent;
    const productDescription = productCard.querySelector('p').textContent;
    
    // Create and show quick view modal
    showQuickViewModal({
        name: productName,
        price: productPrice,
        description: productDescription,
        image: getProductImage(productCard)
    });
}

function handleCustomize(event) {
    event.preventDefault();
    event.stopPropagation();
    
    const productCard = event.target.closest('.product-card');
    const productName = productCard.querySelector('h3').textContent;
    
    // Store product info and redirect to custom design page
    localStorage.setItem('customizeProduct', JSON.stringify({
        name: productName,
        timestamp: Date.now()
    }));
    
    // Redirect to custom design page
    window.location.href = 'custom-design.html';
}

function getProductImage(productCard) {
    const imageDiv = productCard.querySelector('.placeholder-image');
    if (imageDiv) {
        const style = window.getComputedStyle(imageDiv);
        const backgroundImage = style.backgroundImage;
        if (backgroundImage && backgroundImage !== 'none') {
            return backgroundImage.slice(5, -2); // Remove url(" and ")
        }
    }
    return 'images/placeholder-product.jpg';
}

function showQuickViewModal(product) {
    // Create modal HTML
    const modalHTML = `
        <div class="quick-view-modal" id="quickViewModal">
            <div class="modal-overlay" onclick="closeQuickViewModal()"></div>
            <div class="modal-content">
                <button class="modal-close" onclick="closeQuickViewModal()">&times;</button>
                <div class="modal-body">
                    <div class="modal-image">
                        <div class="product-image-large" style="background-image: url('${product.image}')">
                            <i class="fas fa-image"></i>
                        </div>
                    </div>
                    <div class="modal-info">
                        <h2>${product.name}</h2>
                        <div class="modal-price">${product.price}</div>
                        <p>${product.description}</p>
                        <div class="modal-actions">
                            <button class="btn-primary" onclick="addToCart('${product.name}')">
                                <i class="fas fa-shopping-cart"></i> Add to Cart
                            </button>
                            <button class="btn-secondary" onclick="customizeFromModal('${product.name}')">
                                <i class="fas fa-edit"></i> Customize
                            </button>
                            <button class="btn-secondary" onclick="window.location.href='measurements.html'">
                                <i class="fas fa-ruler"></i> Size Guide
                            </button>
                        </div>
                        <div class="modal-features">
                            <h4>Features:</h4>
                            <ul>
                                <li><i class="fas fa-check"></i> Authentic Ethiopian design</li>
                                <li><i class="fas fa-check"></i> Premium quality materials</li>
                                <li><i class="fas fa-check"></i> Custom tailoring available</li>
                                <li><i class="fas fa-check"></i> Traditional craftsmanship</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to page
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Show modal with animation
    setTimeout(() => {
        document.getElementById('quickViewModal').classList.add('show');
    }, 10);
}

function closeQuickViewModal() {
    const modal = document.getElementById('quickViewModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

function addToCart(productName) {
    // Add to cart functionality
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItem = cart.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: productName,
            quantity: 1,
            timestamp: Date.now()
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Show success message
    showNotification('Product added to cart!', 'success');
    closeQuickViewModal();
}

function customizeFromModal(productName) {
    localStorage.setItem('customizeProduct', JSON.stringify({
        name: productName,
        timestamp: Date.now()
    }));
    window.location.href = 'custom-design.html';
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

// Close modal on Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeQuickViewModal();
    }
});