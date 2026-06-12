/**
 * Mode Selection Page
 * Handles mode selection after login/register
 */

// Check if user is authenticated
async function checkAuth() {
    try {
        const response = await fetch('/api/auth/me', {
            credentials: 'include'
        });
        
        if (!response.ok) {
            // Not authenticated, redirect to login
            window.location.href = '/static/login.html';
            return false;
        }
        
        const data = await response.json();
        
        // Display username
        const usernameEl = document.getElementById('welcome-username');
        if (usernameEl) {
            usernameEl.textContent = data.username;
        }
        
        // Store username
        localStorage.setItem('username', data.username);
        
        return true;
    } catch (error) {
        console.error('Auth check failed:', error);
        window.location.href = '/static/login.html';
        return false;
    }
}

// Mode selection
const modeCards = document.querySelectorAll('.mode-card');
const confirmBtn = document.getElementById('confirm-btn');
let selectedMode = null;

// Check if mode already exists
const existingMode = localStorage.getItem('mode');
if (existingMode) {
    // Mode already selected, redirect to main app
    window.location.href = '/static/index.html';
}

modeCards.forEach(card => {
    card.addEventListener('click', () => {
        const mode = card.dataset.mode;
        
        // Update UI
        modeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        // Enable confirm button
        selectedMode = mode;
        confirmBtn.disabled = false;
    });
});

// Confirm button handler
confirmBtn.addEventListener('click', () => {
    if (!selectedMode) return;
    
    // Save mode to localStorage
    localStorage.setItem('mode', selectedMode);
    
    // Redirect to main app
    window.location.href = '/static/index.html';
});

// Check authentication on load
checkAuth();
