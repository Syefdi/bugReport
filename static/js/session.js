/**
 * Session Management Module
 * Handles user session with localStorage
 */

const Session = {
    /**
     * Initialize session - check if user has logged in
     * @returns {Object|null} Session data or null
     */
    init() {
        const sessionData = this.get();
        
        // If no session and not on landing page, redirect to landing
        if (!sessionData && !window.location.pathname.includes('landing.html')) {
            window.location.href = '/static/landing.html';
            return null;
        }
        
        return sessionData;
    },

    /**
     * Get session data from localStorage
     * @returns {Object|null} Session data {name, mode, theme}
     */
    get() {
        const data = localStorage.getItem('bugReportSession');
        return data ? JSON.parse(data) : null;
    },

    /**
     * Set session data in localStorage
     * @param {string} name - User name
     * @param {string} mode - User mode (tester or developer)
     * @param {string} theme - Theme preference (light or dark)
     */
    set(name, mode, theme) {
        const sessionData = {
            name: name,
            mode: mode,
            theme: theme || 'light',
            timestamp: new Date().toISOString()
        };
        localStorage.setItem('bugReportSession', JSON.stringify(sessionData));
    },

    /**
     * Update mode only (keep name and theme)
     * @param {string} mode - New mode (tester or developer)
     */
    updateMode(mode) {
        const session = this.get();
        if (session) {
            session.mode = mode;
            localStorage.setItem('bugReportSession', JSON.stringify(session));
        }
    },

    /**
     * Clear session data
     */
    clear() {
        localStorage.removeItem('bugReportSession');
    },

    /**
     * Check if current mode is Tester
     * @returns {boolean}
     */
    isTester() {
        const session = this.get();
        return session && session.mode === 'tester';
    },

    /**
     * Check if current mode is Developer
     * @returns {boolean}
     */
    isDeveloper() {
        const session = this.get();
        return session && session.mode === 'developer';
    },

    /**
     * Get current user name
     * @returns {string|null}
     */
    getName() {
        const session = this.get();
        return session ? session.name : null;
    },

    /**
     * Get current mode
     * @returns {string|null}
     */
    getMode() {
        const session = this.get();
        return session ? session.mode : null;
    },

    /**
     * Get saved theme preference
     * @returns {string|null}
     */
    getTheme() {
        const session = this.get();
        return session ? session.theme : null;
    }
};
