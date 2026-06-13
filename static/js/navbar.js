/**
 * Navbar Module
 * Handles navbar display, mode switching, theme toggling, and logout
 */

/**
 * Initialize navbar
 */
async function initNavbar() {
    // Initialize session (will redirect to login if not authenticated)
    const session = await Session.init();
    if (!session) return;

    // Update navbar UI
    updateNavbarUI(session);

    // Setup theme toggle button
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', handleThemeToggle);
        updateThemeIcon();
    }

    // Setup mode switch button (only exists on index.html)
    const switchModeBtn = document.getElementById('switch-mode-btn');
    if (switchModeBtn) {
        switchModeBtn.addEventListener('click', showModeSwitchModal);
        
        const confirmBtn = document.getElementById('confirm-switch-btn');
        const cancelBtn = document.getElementById('cancel-switch-btn');
        const modal = document.getElementById('mode-switch-modal');
        
        if (confirmBtn) confirmBtn.addEventListener('click', confirmModeSwitch);
        if (cancelBtn) cancelBtn.addEventListener('click', closeModeSwitchModal);
        
        // Close modal on background click
        if (modal) {
            modal.addEventListener('click', (e) => {
                if (e.target.id === 'mode-switch-modal') {
                    closeModeSwitchModal();
                }
            });
        }
    }

    // Setup logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }
}

/**
 * Handle logout
 */
async function handleLogout() {
    const confirmed = await Utils.showConfirmDialog({
        title: 'Confirm Logout',
        message: 'Are you sure you want to logout? You will need to login again to access the application.',
        confirmText: 'Logout',
        cancelText: 'Cancel',
        type: 'warning'
    });

    if (confirmed) {
        await Session.logout();
    }
}

/**
 * Handle theme toggle
 */
function handleThemeToggle() {
    Theme.toggle();
    updateThemeIcon();
}

/**
 * Update theme icon based on current theme
 */
function updateThemeIcon() {
    const themeIcon = document.getElementById('theme-icon');
    if (!themeIcon) return;
    
    if (Theme.isDark()) {
        // Moon icon
        themeIcon.innerHTML = `
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        `;
    } else {
        // Sun icon
        themeIcon.innerHTML = `
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        `;
    }
}

/**
 * Update navbar UI with session data
 * @param {Object} session - Session data
 */
function updateNavbarUI(session) {
    // Update user name display
    document.getElementById('user-name-display').textContent = `Hello, ${session.username}`;

    // Update mode badge and page title
    const modeBadge = document.getElementById('mode-badge');
    const pageTitle = document.getElementById('page-title');
    
    if (session.mode === 'tester') {
        modeBadge.textContent = 'Tester Mode';
        modeBadge.className = 'mode-badge';
        if (pageTitle) pageTitle.textContent = 'My Bug Reports';
    } else {
        modeBadge.textContent = 'Developer Mode';
        modeBadge.className = 'mode-badge';
        if (pageTitle) pageTitle.textContent = 'Assigned to Me';
    }
}

/**
 * Show mode switch modal
 */
function showModeSwitchModal() {
    const modal = document.getElementById('mode-switch-modal');
    const currentMode = Session.getMode();

    // Set current mode as checked
    const radios = document.querySelectorAll('input[name="switch-mode"]');
    radios.forEach(radio => {
        radio.checked = radio.value === currentMode;
    });

    modal.classList.remove('hidden');
}

/**
 * Close mode switch modal
 */
function closeModeSwitchModal() {
    document.getElementById('mode-switch-modal').classList.add('hidden');
}

/**
 * Confirm mode switch
 */
function confirmModeSwitch() {
    const selectedMode = document.querySelector('input[name="switch-mode"]:checked');
    
    if (!selectedMode) {
        Utils.displayError('Please select a mode');
        return;
    }

    const newMode = selectedMode.value;
    const currentMode = Session.getMode();

    // Check if mode actually changed
    if (newMode === currentMode) {
        closeModeSwitchModal();
        return;
    }

    // Update session
    Session.updateMode(newMode);

    // Close modal
    closeModeSwitchModal();

    // Show success message
    Utils.displaySuccess('Mode switched successfully. Reloading...');

    // Reload page to apply new mode
    setTimeout(() => {
        window.location.reload();
    }, 500);
}

// Initialize when page loads (on any page with navbar)
document.addEventListener('DOMContentLoaded', initNavbar);

