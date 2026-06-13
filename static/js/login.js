/**
 * Login and Register Page
 * Handles authentication and theme selection
 */

// Check if already logged in
async function checkAuthStatus() {
    try {
        const response = await fetch('/api/auth/me', {
            credentials: 'include'
        });
        
        if (response.ok) {
            // Already logged in, redirect to mode selection or main app
            const mode = localStorage.getItem('mode');
            if (!mode) {
                window.location.href = '/static/mode-selection.html';
            } else {
                window.location.href = '/static/index.html';
            }
        }
    } catch (error) {
        // Not logged in, stay on login page
        console.log('Not authenticated');
    }
}

// Form tab switching
const formTabs = document.querySelectorAll('.form-tab');
const formContents = document.querySelectorAll('.form-content');

formTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const formType = tab.dataset.form;
        
        // Update tab active state
        formTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        // Update form visibility
        formContents.forEach(form => {
            if (form.id === `${formType}-form`) {
                form.classList.add('active');
            } else {
                form.classList.remove('active');
            }
        });
        
        // Clear messages
        hideGlobalMessage();
        clearFieldErrors();
    });
});

// Theme selection
const themeCards = document.querySelectorAll('.theme-card');

themeCards.forEach(card => {
    card.addEventListener('click', () => {
        const theme = card.dataset.theme;
        
        // Update UI
        themeCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        // Apply theme
        setTheme(theme);
    });
});

// Set initial theme selection based on current theme
const currentTheme = getTheme();
themeCards.forEach(card => {
    if (card.dataset.theme === currentTheme) {
        card.classList.add('selected');
    }
});

// Message helpers
function showGlobalMessage(message, type = 'error') {
    const messageEl = document.getElementById('global-message');
    const messageText = document.getElementById('global-message-text');
    
    messageText.textContent = message;
    messageEl.className = `message ${type === 'error' ? 'message-error' : 'message-success'} visible`;
}

function hideGlobalMessage() {
    const messageEl = document.getElementById('global-message');
    messageEl.classList.remove('visible');
}

function showFieldError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    
    input.classList.add('error');
    errorEl.textContent = message;
    errorEl.classList.add('visible');
}

function clearFieldError(fieldId) {
    const input = document.getElementById(fieldId);
    const errorEl = document.getElementById(`${fieldId}-error`);
    
    input.classList.remove('error');
    errorEl.classList.remove('visible');
}

function clearFieldErrors() {
    const inputs = document.querySelectorAll('.input');
    const errors = document.querySelectorAll('.error-message');
    
    inputs.forEach(input => input.classList.remove('error'));
    errors.forEach(error => error.classList.remove('visible'));
}

// Login form handler
const loginForm = document.getElementById('login-form-element');
const loginSubmitBtn = document.getElementById('login-submit');

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    hideGlobalMessage();
    clearFieldErrors();
    
    // Get form data
    const username = document.getElementById('login-username').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Validation
    if (!username) {
        showFieldError('login-username', 'Username is required');
        return;
    }
    
    if (!password) {
        showFieldError('login-password', 'Password is required');
        return;
    }
    
    // Disable button and show loading
    loginSubmitBtn.disabled = true;
    loginSubmitBtn.innerHTML = '<span class="loading"></span>';
    
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store username
            localStorage.setItem('username', data.user.username);
            
            // Show success and redirect to mode selection
            showGlobalMessage('Login successful! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = '/static/mode-selection.html';
            }, 1000);
        } else {
            // Show error
            showGlobalMessage(data.detail || 'Login failed');
            loginSubmitBtn.disabled = false;
            loginSubmitBtn.textContent = 'Login';
        }
    } catch (error) {
        showGlobalMessage('Network error. Please try again.');
        loginSubmitBtn.disabled = false;
        loginSubmitBtn.textContent = 'Login';
    }
});

// Register form handler
const registerForm = document.getElementById('register-form-element');
const registerSubmitBtn = document.getElementById('register-submit');

registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Clear previous errors
    hideGlobalMessage();
    clearFieldErrors();
    
    // Get form data
    const username = document.getElementById('register-username').value.trim();
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // Validation
    let hasError = false;
    
    if (!username) {
        showFieldError('register-username', 'Username is required');
        hasError = true;
    } else if (username.length < 3 || username.length > 50) {
        showFieldError('register-username', 'Username must be 3-50 characters');
        hasError = true;
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        showFieldError('register-username', 'Username can only contain letters, numbers, and underscores');
        hasError = true;
    }
    
    if (!password) {
        showFieldError('register-password', 'Password is required');
        hasError = true;
    } else if (password.length < 6) {
        showFieldError('register-password', 'Password must be at least 6 characters');
        hasError = true;
    }
    
    if (!confirmPassword) {
        showFieldError('register-confirm-password', 'Please confirm your password');
        hasError = true;
    } else if (password !== confirmPassword) {
        showFieldError('register-confirm-password', 'Passwords do not match');
        hasError = true;
    }
    
    if (hasError) return;
    
    // Disable button and show loading
    registerSubmitBtn.disabled = true;
    registerSubmitBtn.innerHTML = '<span class="loading"></span>';
    
    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify({ username, password })
        });
        
        const data = await response.json();
        
        if (response.ok) {
            // Store username
            localStorage.setItem('username', data.user.username);
            
            // Show success and redirect to mode selection
            showGlobalMessage('Registration successful! Redirecting...', 'success');
            
            setTimeout(() => {
                window.location.href = '/static/mode-selection.html';
            }, 1000);
        } else {
            // Show error
            if (data.detail && data.detail.includes('already exists')) {
                showFieldError('register-username', 'Username already exists');
            } else {
                showGlobalMessage(data.detail || 'Registration failed');
            }
            registerSubmitBtn.disabled = false;
            registerSubmitBtn.textContent = 'Register';
        }
    } catch (error) {
        showGlobalMessage('Network error. Please try again.');
        registerSubmitBtn.disabled = false;
        registerSubmitBtn.textContent = 'Register';
    }
});

// Clear field error on input
document.querySelectorAll('.input').forEach(input => {
    input.addEventListener('input', () => {
        clearFieldError(input.id);
    });
});

// Password toggle functionality
document.querySelectorAll('.password-toggle').forEach(button => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-target');
        const input = document.getElementById(targetId);
        
        if (input.type === 'password') {
            input.type = 'text';
            button.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
            `;
        } else {
            input.type = 'password';
            button.innerHTML = `
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                </svg>
            `;
        }
    });
});

// Check auth status on load
checkAuthStatus();
