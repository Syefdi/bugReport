/**
 * Session Management Module
 * Handles user authentication and session with API
 */

const Session = {
    /**
     * Initialize session - check if user is authenticated
     * @returns {Object|null} Session data or null
     */
    async init() {
        // If on login or mode selection page, don't check auth
        if (window.location.pathname.includes('login.html') || 
            window.location.pathname.includes('mode-selection.html')) {
            return null;
        }
        
        // Check authentication with backend
        try {
            const response = await fetch('/api/auth/me', {
                credentials: 'include'
            });
            
            if (!response.ok) {
                // Not authenticated, redirect to login
                window.location.href = '/static/login.html';
                return null;
            }
            
            const userData = await response.json();
            
            // Store username
            localStorage.setItem('username', userData.username);
            
            // Check if mode is set
            const mode = localStorage.getItem('mode');
            if (!mode) {
                // No mode selected, redirect to mode selection
                window.location.href = '/static/mode-selection.html';
                return null;
            }
            
            return {
                username: userData.username,
                mode: mode
            };
        } catch (error) {
            console.error('Session check failed:', error);
            window.location.href = '/static/login.html';
            return null;
        }
    },

    /**
     * Logout user
     */
    async logout() {
        try {
            await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include'
            });
        } catch (error) {
            console.error('Logout failed:', error);
        } finally {
            // Clear local storage
            localStorage.removeItem('username');
            localStorage.removeItem('mode');
            
            // Redirect to login
            window.location.href = '/static/login.html';
        }
    },

    /**
     * Update mode only
     * @param {string} mode - New mode (tester or developer)
     */
    updateMode(mode) {
        localStorage.setItem('mode', mode);
    },

    /**
     * Check if current mode is Tester
     * @returns {boolean}
     */
    isTester() {
        return localStorage.getItem('mode') === 'tester';
    },

    /**
     * Check if current mode is Developer
     * @returns {boolean}
     */
    isDeveloper() {
        return localStorage.getItem('mode') === 'developer';
    },

    /**
     * Get current username
     * @returns {string|null}
     */
    getUsername() {
        return localStorage.getItem('username');
    },

    /**
     * Get current mode
     * @returns {string|null}
     */
    getMode() {
        return localStorage.getItem('mode');
    }
};

