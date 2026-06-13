/**
 * API Client Module
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = '/api';

const BugAPI = {
    /**
     * Create a new bug report
     * @param {Object} bugData - Bug report data
     * @returns {Promise<Object>} Created bug report
     */
    async createBug(bugData) {
        const response = await fetch(`${API_BASE_URL}/bugs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(bugData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to create bug report');
        }

        return await response.json();
    },

    /**
     * Get all bug reports with optional filters
     * @param {Object} params - Query parameters (severity, status, search, sort_by, sort_order, reporter_name, assigned_to)
     * @returns {Promise<Array>} List of bug reports
     */
    async getBugs(params = {}) {
        const queryParams = new URLSearchParams();

        if (params.severity && params.severity.length > 0) {
            params.severity.forEach(s => queryParams.append('severity', s));
        }

        if (params.status && params.status.length > 0) {
            params.status.forEach(s => queryParams.append('status', s));
        }

        if (params.search) {
            queryParams.append('search', params.search);
        }

        if (params.sort_by) {
            queryParams.append('sort_by', params.sort_by);
        }

        if (params.sort_order) {
            queryParams.append('sort_order', params.sort_order);
        }

        if (params.reporter_name) {
            queryParams.append('reporter_name', params.reporter_name);
        }

        if (params.assigned_to) {
            queryParams.append('assigned_to', params.assigned_to);
        }

        const response = await fetch(`${API_BASE_URL}/bugs?${queryParams.toString()}`, {
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to fetch bug reports');
        }

        return await response.json();
    },

    /**
     * Get a single bug report by ID
     * @param {number} bugId - Bug report ID
     * @returns {Promise<Object>} Bug report with audit trail
     */
    async getBug(bugId) {
        const response = await fetch(`${API_BASE_URL}/bugs/${bugId}`, {
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to fetch bug report');
        }

        return await response.json();
    },

    /**
     * Update a bug report
     * @param {number} bugId - Bug report ID
     * @param {Object} bugData - Updated bug report data
     * @returns {Promise<Object>} Updated bug report
     */
    async updateBug(bugId, bugData) {
        const response = await fetch(`${API_BASE_URL}/bugs/${bugId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            credentials: 'include',
            body: JSON.stringify(bugData)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to update bug report');
        }

        return await response.json();
    },

    /**
     * Delete a bug report
     * @param {number} bugId - Bug report ID
     * @returns {Promise<void>}
     */
    async deleteBug(bugId) {
        const response = await fetch(`${API_BASE_URL}/bugs/${bugId}`, {
            method: 'DELETE',
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to delete bug report');
        }
    },

    /**
     * Get dashboard statistics
     * @returns {Promise<Object>} Statistics by status and severity
     */
    async getDashboardStats() {
        const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to fetch statistics');
        }

        return await response.json();
    },

    /**
     * Export bug reports to CSV
     * @param {Object} params - Query parameters (severity, status, search)
     * @returns {Promise<Blob>} CSV file blob
     */
    async exportCSV(params = {}) {
        const queryParams = new URLSearchParams();

        if (params.severity && params.severity.length > 0) {
            params.severity.forEach(s => queryParams.append('severity', s));
        }

        if (params.status && params.status.length > 0) {
            params.status.forEach(s => queryParams.append('status', s));
        }

        if (params.search) {
            queryParams.append('search', params.search);
        }

        const response = await fetch(`${API_BASE_URL}/export/csv?${queryParams.toString()}`, {
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to export CSV');
        }

        return await response.blob();
    },

    /**
     * Get all users (excluding current user)
     * @returns {Promise<Array>} List of users
     */
    async getUsers() {
        const response = await fetch(`${API_BASE_URL}/auth/users`, {
            credentials: 'include'
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.detail || 'Failed to fetch users');
        }

        return await response.json();
    }
};
