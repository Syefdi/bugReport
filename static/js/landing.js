/**
 * Landing Page Module
 * Handles name input, mode selection, and theme selection
 */

let selectedTheme = null;

/**
 * Initialize landing page
 */
function initLanding() {
    // If user already has session, redirect to main page
    const session = Session.get();
    if (session) {
        window.location.href = '/static/index.html';
        return;
    }

    // Check if there's a saved theme and pre-select it
    const savedTheme = Theme.get();
    if (savedTheme) {
        selectedTheme = savedTheme;
        updateThemeCardSelection(savedTheme);
    }

    // Setup form submission
    document.getElementById('landing-form').addEventListener('submit', handleLandingSubmit);
    
    // Setup character counter
    document.getElementById('user-name').addEventListener('input', updateNameCounter);
    
    // Setup theme card selection
    document.querySelectorAll('.theme-card').forEach(card => {
        card.addEventListener('click', handleThemeCardClick);
    });
    
    // Check if form should be enabled
    updateSubmitButtonState();
}

/**
 * Handle theme card click
 * @param {Event} e - Click event
 */
function handleThemeCardClick(e) {
    const card = e.currentTarget;
    const theme = card.dataset.theme;
    
    selectedTheme = theme;
    
    // Update visual selection
    updateThemeCardSelection(theme);
    
    // Apply theme immediately as live preview
    Theme.set(theme);
    
    // Update submit button state
    updateSubmitButtonState();
}

/**
 * Update theme card selection UI
 * @param {string} theme - Selected theme
 */
function updateThemeCardSelection(theme) {
    document.querySelectorAll('.theme-card').forEach(card => {
        if (card.dataset.theme === theme) {
            card.classList.add('selected');
        } else {
            card.classList.remove('selected');
        }
    });
}

/**
 * Update name character counter
 */
function updateNameCounter() {
    const input = document.getElementById('user-name');
    const counter = document.getElementById('name-count');
    
    if (input && counter) {
        const length = input.value.length;
        counter.textContent = `${length}/100`;
        
        if (length > 90) {
            counter.style.color = '#dc2626';
        } else {
            counter.style.color = '';
        }
    }
    
    // Update submit button state
    updateSubmitButtonState();
}

/**
 * Update submit button state based on form completeness
 */
function updateSubmitButtonState() {
    const submitBtn = document.querySelector('button[type="submit"]');
    const userName = document.getElementById('user-name').value.trim();
    const selectedMode = document.querySelector('input[name="mode"]:checked');
    
    if (userName && selectedMode && selectedTheme) {
        submitBtn.disabled = false;
    } else {
        submitBtn.disabled = true;
    }
}

/**
 * Handle landing form submission
 * @param {Event} e - Form submit event
 */
function handleLandingSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    const errorMessage = document.getElementById('error-message');
    errorMessage.classList.add('hidden');
    
    // Get form data
    const userName = document.getElementById('user-name').value.trim();
    const selectedMode = document.querySelector('input[name="mode"]:checked');
    
    // Validate
    if (!userName) {
        showError('Please enter your name');
        return;
    }
    
    if (userName.length > 100) {
        showError('Name must not exceed 100 characters');
        return;
    }
    
    if (!selectedMode) {
        showError('Please select a mode');
        return;
    }
    
    if (!selectedTheme) {
        showError('Please select a theme');
        return;
    }
    
    const mode = selectedMode.value;
    
    // Save to session
    Session.set(userName, mode, selectedTheme);
    
    // Ensure theme is applied
    Theme.set(selectedTheme);
    
    // Redirect to main page
    window.location.href = '/static/index.html';
}

/**
 * Show error message
 * @param {string} message - Error message
 */
function showError(message) {
    const errorDiv = document.getElementById('error-message');
    const errorText = errorDiv.querySelector('p');
    
    errorText.textContent = message;
    errorDiv.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Setup mode selection listener to update button state
document.addEventListener('DOMContentLoaded', () => {
    initLanding();
    
    // Add listener to mode radio buttons
    document.querySelectorAll('input[name="mode"]').forEach(radio => {
        radio.addEventListener('change', updateSubmitButtonState);
    });
});
