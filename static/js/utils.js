/**
 * Utility Functions Module
 * Shared helper functions for all frontend pages
 */

const Utils = {
    /**
     * Format ISO 8601 timestamp to human-readable format
     * @param {string} isoString - ISO 8601 timestamp
     * @returns {string} Formatted date string
     */
    formatDate(isoString) {
        const date = new Date(isoString);
        return date.toLocaleString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    },

    /**
     * Truncate text with ellipsis
     * @param {string} text - Text to truncate
     * @param {number} maxLength - Maximum length
     * @returns {string} Truncated text
     */
    truncateText(text, maxLength) {
        if (text.length <= maxLength) {
            return text;
        }
        return text.substring(0, maxLength) + '...';
    },

    /**
     * Escape HTML special characters to prevent XSS
     * @param {string} text - Text to escape
     * @returns {string} Escaped text
     */
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    },

    /**
     * Display error message
     * @param {string} message - Error message
     * @param {number} duration - Duration in ms (default: 5000)
     */
    displayError(message, duration = 5000) {
        const container = document.getElementById('message-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast toast-error';
        toast.textContent = message;
        
        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, duration);
    },

    /**
     * Display success message
     * @param {string} message - Success message
     * @param {number} duration - Duration in ms (default: 3000)
     */
    displaySuccess(message, duration = 3000) {
        const container = document.getElementById('message-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast toast-success';
        toast.textContent = message;
        
        container.appendChild(toast);

        setTimeout(() => {
            toast.remove();
        }, duration);
    },

    /**
     * Get severity badge color classes
     * @param {string} severity - Severity value
     * @returns {string} CSS classes (now minimal/monochrome)
     */
    getSeverityColor(severity) {
        // All badges use same minimal style now
        return 'badge';
    },

    /**
     * Get status badge color classes
     * @param {string} status - Status value
     * @returns {string} CSS classes (now minimal/monochrome)
     */
    getStatusColor(status) {
        // All badges use same minimal style now
        return 'badge';
    },

    /**
     * Parse query parameters from URL
     * @returns {Object} Query parameters
     */
    getQueryParams() {
        const params = {};
        const searchParams = new URLSearchParams(window.location.search);
        
        for (const [key, value] of searchParams.entries()) {
            if (params[key]) {
                // Handle multiple values for same key
                if (Array.isArray(params[key])) {
                    params[key].push(value);
                } else {
                    params[key] = [params[key], value];
                }
            } else {
                params[key] = value;
            }
        }
        
        return params;
    },

    /**
     * Update URL with query parameters without reloading
     * @param {Object} params - Query parameters
     */
    updateQueryParams(params) {
        const searchParams = new URLSearchParams();
        
        for (const [key, value] of Object.entries(params)) {
            if (Array.isArray(value)) {
                value.forEach(v => searchParams.append(key, v));
            } else if (value) {
                searchParams.append(key, value);
            }
        }
        
        const newUrl = `${window.location.pathname}${searchParams.toString() ? '?' + searchParams.toString() : ''}`;
        window.history.pushState({}, '', newUrl);
    },

    /**
     * Show confirmation dialog
     * @param {Object} options - Dialog options
     * @param {string} options.title - Dialog title
     * @param {string} options.message - Dialog message
     * @param {string} options.confirmText - Confirm button text (default: 'Confirm')
     * @param {string} options.cancelText - Cancel button text (default: 'Cancel')
     * @param {string} options.type - Dialog type: 'danger', 'warning', 'info' (default: 'warning')
     * @returns {Promise<boolean>} True if confirmed, false if cancelled
     */
    showConfirmDialog(options) {
        return new Promise((resolve) => {
            const {
                title = 'Confirm Action',
                message = 'Are you sure you want to proceed?',
                confirmText = 'Confirm',
                cancelText = 'Cancel',
                type = 'warning'
            } = options;

            // Create modal overlay
            const overlay = document.createElement('div');
            overlay.className = 'confirm-dialog-overlay';
            overlay.innerHTML = `
                <div class="confirm-dialog">
                    <div class="confirm-dialog-header">
                        <h3 class="confirm-dialog-title">${title}</h3>
                    </div>
                    <div class="confirm-dialog-body">
                        <p class="confirm-dialog-message">${message}</p>
                    </div>
                    <div class="confirm-dialog-actions">
                        <button class="btn btn-secondary confirm-dialog-cancel">${cancelText}</button>
                        <button class="btn confirm-dialog-confirm ${type === 'danger' ? 'btn-danger' : 'btn-primary'}">${confirmText}</button>
                    </div>
                </div>
            `;

            document.body.appendChild(overlay);

            // Focus on confirm button
            setTimeout(() => {
                overlay.querySelector('.confirm-dialog-confirm').focus();
            }, 100);

            // Handle confirm
            const confirmBtn = overlay.querySelector('.confirm-dialog-confirm');
            confirmBtn.addEventListener('click', () => {
                overlay.remove();
                resolve(true);
            });

            // Handle cancel
            const cancelBtn = overlay.querySelector('.confirm-dialog-cancel');
            cancelBtn.addEventListener('click', () => {
                overlay.remove();
                resolve(false);
            });

            // Handle background click
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    overlay.remove();
                    resolve(false);
                }
            });

            // Handle ESC key
            const handleEsc = (e) => {
                if (e.key === 'Escape') {
                    overlay.remove();
                    resolve(false);
                    document.removeEventListener('keydown', handleEsc);
                }
            };
            document.addEventListener('keydown', handleEsc);
        });
    }
};
