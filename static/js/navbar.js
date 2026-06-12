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

    // Setup mode switch button
    document.getElementById('switch-mode-btn').addEventListener('click', showModeSwitchModal);
    document.getElementById('confirm-switch-btn').addEventListener('click', confirmModeSwitch);
    document.getElementById('cancel-switch-btn').addEventListener('click', closeModeSwitchModal);

    // Setup logout button
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    // Close modal on background click
    document.getElementById('mode-switch-modal').addEventListener('click', (e) => {
        if (e.target.id === 'mode-switch-modal') {
            closeModeSwitchModal();
        }
    });
}

/**
 * Handle logout
 */
async function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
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
        themeIcon.textContent = '🌙';
    } else {
        themeIcon.textContent = '☀️';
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

// Initialize when page loads
if (document.getElementById('switch-mode-btn')) {
    document.addEventListener('DOMContentLoaded', initNavbar);
}

