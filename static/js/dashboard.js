/**
 * Dashboard Statistics Module
 * Handles dashboard widget rendering and updates
 */

const Dashboard = {
    /**
     * Load and render dashboard statistics
     */
    async loadStats() {
        try {
            const stats = await BugAPI.getDashboardStats();
            this.renderStats(stats);
        } catch (error) {
            console.error('Failed to load dashboard stats:', error);
        }
    },

    /**
     * Render dashboard statistics
     * @param {Object} stats - Statistics data
     */
    renderStats(stats) {
        // Update status counts
        const statusCounts = stats.by_status || {};
        this.updateStatElement('stat-open', statusCounts['Open'] || 0);
        this.updateStatElement('stat-in-progress', statusCounts['In Progress'] || 0);
        this.updateStatElement('stat-resolved', statusCounts['Resolved'] || 0);

        // Update severity counts
        const severityCounts = stats.by_severity || {};
        this.updateStatElement('stat-critical', severityCounts['Critical'] || 0);
    },

    /**
     * Update a stat element
     * @param {string} elementId - Element ID
     * @param {number} value - Stat value
     */
    updateStatElement(elementId, value) {
        const element = document.getElementById(elementId);
        if (element) {
            // Remove loading skeleton if present
            const skeleton = element.querySelector('.loading-skeleton');
            if (skeleton) {
                skeleton.remove();
            }
            element.textContent = value;
        }
    }
};

// Auto-load stats when page loads (if dashboard exists)
if (document.getElementById('dashboard')) {
    document.addEventListener('DOMContentLoaded', () => {
        Dashboard.loadStats();
    });
}
