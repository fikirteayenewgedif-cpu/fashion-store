// Measurements page functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeMeasurementForm();
    loadSavedProfiles();
    initializeMeasurementGuide();
});

function initializeMeasurementForm() {
    const form = document.getElementById('measurementForm');
    const categorySelect = document.getElementById('category');
    
    if (!form) return;
    
    // Category change handler
    if (categorySelect) {
        categorySelect.addEventListener('change', function() {
            updateMeasurementDiagram(this.value);
            updateMeasurementFields(this.value);
        });
    }
    
    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        saveMeasurements();
    });
    
    // Auto-save draft functionality
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', debounce(saveDraft, 2000));
    });
    
    // Load draft if exists
    loadDraft();
}

function updateMeasurementDiagram(category) {
    const diagram = document.getElementById('measurementDiagram');
    if (!diagram) return;
    
    const diagramSources = {
        'women': 'images/women-measurements.jpg',
        'men': 'images/men-measurements.jpg',
        'children': 'images/children-measurements.jpg'
    };
    
    diagram.src = diagramSources[category] || 'images/measurement-guide.jpg';
}

function updateMeasurementFields(category) {
    // Show/hide category-specific fields
    const allFields = document.querySelectorAll('.measurement-field');
    const categoryFields = document.querySelectorAll(`.measurement-field[data-category="${category}"]`);
    
    allFields.forEach(field => field.style.display = 'none');
    categoryFields.forEach(field => field.style.display = 'block');
}

function saveMeasurements() {
    const formData = new FormData(document.getElementById('measurementForm'));
    const measurements = {};
    
    for (let [key, value] of formData.entries()) {
        measurements[key] = value;
    }
    
    // Add timestamp and ID
    measurements.id = Date.now().toString();
    measurements.createdAt = new Date().toISOString();
    measurements.updatedAt = new Date().toISOString();
    
    // Get existing profiles
    let profiles = JSON.parse(localStorage.getItem('measurement_profiles')) || [];
    
    // Add new profile
    profiles.push(measurements);
    
    // Save to localStorage
    localStorage.setItem('measurement_profiles', JSON.stringify(profiles));
    
    // Clear draft
    localStorage.removeItem('measurement_draft');
    
    showNotification('Measurements saved successfully!', 'success');
    
    // Refresh profiles display
    loadSavedProfiles();
    
    // Reset form
    document.getElementById('measurementForm').reset();
}

function saveDraft() {
    const formData = new FormData(document.getElementById('measurementForm'));
    const draft = {};
    
    for (let [key, value] of formData.entries()) {
        if (value.trim()) {
            draft[key] = value;
        }
    }
    
    if (Object.keys(draft).length > 0) {
        localStorage.setItem('measurement_draft', JSON.stringify(draft));
        showNotification('Draft saved automatically', 'info');
    }
}

function loadDraft() {
    const draft = JSON.parse(localStorage.getItem('measurement_draft'));
    if (!draft) return;
    
    const form = document.getElementById('measurementForm');
    
    Object.keys(draft).forEach(key => {
        const field = form.querySelector(`[name="${key}"]`);
        if (field) {
            field.value = draft[key];
        }
    });
    
    showNotification('Draft loaded', 'info');
}

function loadSavedProfiles() {
    const profiles = JSON.parse(localStorage.getItem('measurement_profiles')) || [];
    const container = document.getElementById('measurementProfiles');
    
    if (!container) return;
    
    if (profiles.length === 0) {
        container.innerHTML = '<p class="no-profiles">No saved measurement profiles yet.</p>';
        return;
    }
    
    container.innerHTML = profiles.map(profile => `
        <div class="profile-card" data-id="${profile.id}">
            <div class="profile-header">
                <h4>${profile.category ? profile.category.charAt(0).toUpperCase() + profile.category.slice(1) : 'Unknown'} Profile</h4>
                <div class="profile-actions">
                    <button onclick="loadProfile('${profile.id}')" class="btn-load">Load</button>
                    <button onclick="editProfile('${profile.id}')" class="btn-edit">Edit</button>
                    <button onclick="deleteProfile('${profile.id}')" class="btn-delete">Delete</button>
                </div>
            </div>
            <div class="profile-details">
                <div class="profile-info">
                    <span><strong>Height:</strong> ${profile.height || 'N/A'}"</span>
                    <span><strong>Chest/Bust:</strong> ${profile.chest || 'N/A'}"</span>
                    <span><strong>Waist:</strong> ${profile.waist || 'N/A'}"</span>
                    <span><strong>Hips:</strong> ${profile.hips || 'N/A'}"</span>
                </div>
                <div class="profile-meta">
                    <small>Created: ${formatDate(profile.createdAt)}</small>
                    ${profile.updatedAt !== profile.createdAt ? `<small>Updated: ${formatDate(profile.updatedAt)}</small>` : ''}
                </div>
            </div>
        </div>
    `).join('');
}

function loadProfile(profileId) {
    const profiles = JSON.parse(localStorage.getItem('measurement_profiles')) || [];
    const profile = profiles.find(p => p.id === profileId);
    
    if (!profile) {
        showNotification('Profile not found', 'error');
        return;
    }
    
    const form = document.getElementById('measurementForm');
    
    Object.keys(profile).forEach(key => {
        if (key !== 'id' && key !== 'createdAt' && key !== 'updatedAt') {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) {
                field.value = profile[key];
            }
        }
    });
    
    showNotification('Profile loaded successfully', 'success');
    
    // Scroll to form
    form.scrollIntoView({ behavior: 'smooth' });
}

function editProfile(profileId) {
    loadProfile(profileId);
    
    // Store the profile ID for updating
    document.getElementById('measurementForm').dataset.editingId = profileId;
    
    // Change save button text
    const submitBtn = document.querySelector('#measurementForm button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = 'Update Measurements';
    }
}

function deleteProfile(profileId) {
    if (!confirm('Are you sure you want to delete this measurement profile?')) {
        return;
    }
    
    let profiles = JSON.parse(localStorage.getItem('measurement_profiles')) || [];
    profiles = profiles.filter(p => p.id !== profileId);
    
    localStorage.setItem('measurement_profiles', JSON.stringify(profiles));
    
    showNotification('Profile deleted successfully', 'success');
    loadSavedProfiles();
}

function initializeMeasurementGuide() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all tabs
            tabBtns.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update diagram
            const category = this.dataset.tab;
            updateMeasurementDiagram(category);
            
            // Update category select
            const categorySelect = document.getElementById('category');
            if (categorySelect) {
                categorySelect.value = category;
            }
        });
    });
}

// Measurement validation
function validateMeasurement(input) {
    const value = parseFloat(input.value);
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 100;
    
    if (isNaN(value)) {
        showFieldError(input, 'Please enter a valid number');
        return false;
    }
    
    if (value < min || value > max) {
        showFieldError(input, `Value must be between ${min} and ${max}`);
        return false;
    }
    
    removeFieldError(input);
    return true;
}

// Measurement conversion utilities
function inchesToCm(inches) {
    return (inches * 2.54).toFixed(1);
}

function cmToInches(cm) {
    return (cm / 2.54).toFixed(1);
}

function poundsToKg(pounds) {
    return (pounds * 0.453592).toFixed(1);
}

function kgToPounds(kg) {
    return (kg / 0.453592).toFixed(1);
}

// Unit conversion toggle
function toggleUnits() {
    const isMetric = document.body.classList.toggle('metric-units');
    
    // Update all measurement inputs
    const measurementInputs = document.querySelectorAll('input[type="number"][step]');
    
    measurementInputs.forEach(input => {
        const currentValue = parseFloat(input.value);
        if (!isNaN(currentValue)) {
            if (input.name === 'height') {
                input.value = isMetric ? inchesToCm(currentValue) : cmToInches(currentValue);
            } else if (input.name === 'weight') {
                input.value = isMetric ? poundsToKg(currentValue) : kgToPounds(currentValue);
            } else {
                // Other measurements (chest, waist, etc.)
                input.value = isMetric ? inchesToCm(currentValue) : cmToInches(currentValue);
            }
        }
    });
    
    // Update labels
    updateMeasurementLabels(isMetric);
}

function updateMeasurementLabels(isMetric) {
    const labels = {
        'height': isMetric ? 'Height (cm)' : 'Height (inches)',
        'weight': isMetric ? 'Weight (kg)' : 'Weight (lbs)',
        'chest': isMetric ? 'Chest/Bust (cm)' : 'Chest/Bust (inches)',
        'waist': isMetric ? 'Waist (cm)' : 'Waist (inches)',
        'hips': isMetric ? 'Hips (cm)' : 'Hips (inches)'
    };
    
    Object.keys(labels).forEach(name => {
        const label = document.querySelector(`label[for="${name}"]`);
        if (label) {
            label.textContent = labels[name];
        }
    });
}

// Debounce utility
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}