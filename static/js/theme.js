/**
 * Theme Management Module
 * Handles light/dark theme switching and persistence
 */

const Theme = {
    STORAGE_KEY: 'bugReportTheme',
    LIGHT: 'light',
    DARK: 'dark',

    /**
     * Initialize theme on page load
     */
    init() {
        const savedTheme = this.get();
        if (savedTheme) {
            this.apply(savedTheme);
        } else {
            // Default to light theme
            this.apply(this.LIGHT);
        }
    },

    /**
     * Get current theme from localStorage
     * @returns {string|null} 'light' or 'dark'
     */
    get() {
        return localStorage.getItem(this.STORAGE_KEY);
    },

    /**
     * Set theme in localStorage and apply it
     * @param {string} theme - 'light' or 'dark'
     */
    set(theme) {
        localStorage.setItem(this.STORAGE_KEY, theme);
        this.apply(theme);
    },

    /**
     * Apply theme to document
     * @param {string} theme - 'light' or 'dark'
     */
    apply(theme) {
        if (theme === this.DARK) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    },

    /**
     * Toggle between light and dark theme
     */
    toggle() {
        const currentTheme = this.get();
        const newTheme = currentTheme === this.DARK ? this.LIGHT : this.DARK;
        this.set(newTheme);
        return newTheme;
    },

    /**
     * Check if current theme is dark
     * @returns {boolean}
     */
    isDark() {
        return this.get() === this.DARK;
    },

    /**
     * Check if current theme is light
     * @returns {boolean}
     */
    isLight() {
        return this.get() === this.LIGHT || !this.get();
    }
};

// Initialize theme immediately when script loads (before DOM ready)
Theme.init();

// Legacy helper functions for backward compatibility
function getTheme() {
    return Theme.get() || Theme.LIGHT;
}

function setTheme(theme) {
    Theme.set(theme);
}

function toggleTheme() {
    return Theme.toggle();
}
