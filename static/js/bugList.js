/**
 * Bug List Page Module
 * Handles bug list rendering, filtering, searching, and sorting
 */

let currentFilters = {
    severity: ['Low', 'Medium', 'High', 'Critical'],
    status: ['Open', 'In Progress', 'Resolved'],
    search: '',
    sort_by: 'created_at',
    sort_order: 'desc',
    reporter_name: null,  // Will be set for Tester mode
    assigned_to: null     // Will be set for Developer mode
};

let debounceTimer = null;

/**
 * Initialize bug list page
 */
async function initBugList() {
    // Initialize session (will redirect to login if not authenticated)
    const session = await Session.init();
    if (!session) return;

    // Apply role-based filtering
    if (Session.isTester()) {
        // Tester mode: filter by reporter name (bugs they created)
        currentFilters.reporter_name = Session.getUsername();
    } else if (Session.isDeveloper()) {
        // Developer mode: filter by assigned_to (bugs assigned to them)
        currentFilters.assigned_to = Session.getUsername();
    }

    // Load filters from URL
    loadFiltersFromURL();
    
    // Load bug list
    loadBugList();
    
    // Setup event listeners
    setupFilterListeners();
    setupSearchListener();
    setupSortListeners();
    setupClearFiltersButton();
}

/**
 * Load filters from URL query parameters
 */
function loadFiltersFromURL() {
    const params = Utils.getQueryParams();
    
    if (params.severity) {
        currentFilters.severity = Array.isArray(params.severity) ? params.severity : [params.severity];
    }
    
    if (params.status) {
        currentFilters.status = Array.isArray(params.status) ? params.status : [params.status];
    }
    
    if (params.search) {
        currentFilters.search = params.search;
        document.getElementById('search-input').value = params.search;
    }
    
    if (params.sort_by) {
        currentFilters.sort_by = params.sort_by;
    }
    
    if (params.sort_order) {
        currentFilters.sort_order = params.sort_order;
    }
    
    // Update checkboxes
    updateCheckboxes();
}

/**
 * Update checkboxes based on current filters
 */
function updateCheckboxes() {
    document.querySelectorAll('.severity-filter').forEach(checkbox => {
        checkbox.checked = currentFilters.severity.includes(checkbox.value);
    });
    
    document.querySelectorAll('.status-filter').forEach(checkbox => {
        checkbox.checked = currentFilters.status.includes(checkbox.value);
    });
}

/**
 * Load and render bug list
 */
async function loadBugList() {
    try {
        const bugs = await BugAPI.getBugs(currentFilters);
        renderBugList(bugs);
        
        // Refresh dashboard stats
        Dashboard.loadStats();
        
        // Update URL
        Utils.updateQueryParams(currentFilters);
    } catch (error) {
        Utils.displayError('Failed to load bug reports: ' + error.message);
    }
}

/**
 * Render bug list table
 * @param {Array} bugs - List of bug reports
 */
function renderBugList(bugs) {
    const tbody = document.getElementById('bug-list-body');
    const emptyState = document.getElementById('empty-state');
    const isTester = Session.isTester();
    const isDeveloper = Session.isDeveloper();
    const currentUser = Session.getUsername();
    
    if (bugs.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    tbody.innerHTML = bugs.map(bug => {
        // Tester: can edit/delete their own bugs
        // Developer: can only view (no edit/delete buttons)
        const isOwnBug = bug.reporter_name === currentUser;
        const canEdit = isTester && isOwnBug;
        const canDelete = isTester && isOwnBug;

        return `
        <tr>
            <td style="font-weight: 500;">${Utils.truncateText(bug.title, 50)}</td>
            <td><span class="badge">${bug.severity}</span></td>
            <td><span class="badge">${bug.status}</span></td>
            <td>${bug.assigned_to}</td>
            <td style="color: #666;">${Utils.formatDate(bug.created_at)}</td>
            <td>
                <div style="display: flex; gap: 12px;">
                    <a href="/static/detail.html?id=${bug.id}" class="link">View</a>
                    ${canEdit ? `<a href="/static/edit.html?id=${bug.id}" class="link">Edit</a>` : ''}
                    ${canDelete ? `<button onclick="deleteBug(${bug.id})" class="link" style="background: none; border: none; padding: 0; cursor: pointer; color: #dc2626;">Delete</button>` : ''}
                </div>
            </td>
        </tr>
    `;
    }).join('');
}

/**
 * Setup filter checkbox listeners
 */
function setupFilterListeners() {
    document.querySelectorAll('.severity-filter').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateFiltersFromCheckboxes();
            loadBugList();
        });
    });
    
    document.querySelectorAll('.status-filter').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateFiltersFromCheckboxes();
            loadBugList();
        });
    });
}

/**
 * Update filters from checkbox state
 */
function updateFiltersFromCheckboxes() {
    currentFilters.severity = Array.from(document.querySelectorAll('.severity-filter:checked'))
        .map(cb => cb.value);
    
    currentFilters.status = Array.from(document.querySelectorAll('.status-filter:checked'))
        .map(cb => cb.value);
}

/**
 * Setup search input listener with debouncing
 */
function setupSearchListener() {
    const searchInput = document.getElementById('search-input');
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        
        debounceTimer = setTimeout(() => {
            currentFilters.search = e.target.value.trim();
            loadBugList();
        }, 500); // 500ms debounce
    });
}

/**
 * Setup sort column header listeners
 */
function setupSortListeners() {
    document.querySelectorAll('th[data-sort]').forEach(th => {
        th.addEventListener('click', () => {
            const sortBy = th.getAttribute('data-sort');
            
            // Toggle sort order if same column
            if (currentFilters.sort_by === sortBy) {
                currentFilters.sort_order = currentFilters.sort_order === 'asc' ? 'desc' : 'asc';
            } else {
                currentFilters.sort_by = sortBy;
                currentFilters.sort_order = 'desc';
            }
            
            loadBugList();
            updateSortIndicators();
        });
    });
}

/**
 * Update sort indicators in table headers
 */
function updateSortIndicators() {
    document.querySelectorAll('th[data-sort] .sort-indicator').forEach(indicator => {
        const th = indicator.closest('th');
        const sortBy = th.getAttribute('data-sort');
        
        if (sortBy === currentFilters.sort_by) {
            indicator.textContent = currentFilters.sort_order === 'asc' ? '↑' : '↓';
        } else {
            indicator.textContent = '↕';
        }
    });
}

/**
 * Setup clear filters button
 */
function setupClearFiltersButton() {
    document.getElementById('clear-filters-btn').addEventListener('click', () => {
        // Reset filters
        currentFilters = {
            severity: ['Low', 'Medium', 'High', 'Critical'],
            status: ['Open', 'In Progress', 'Resolved'],
            search: '',
            sort_by: 'created_at',
            sort_order: 'desc'
        };
        
        // Update UI
        document.getElementById('search-input').value = '';
        updateCheckboxes();
        updateSortIndicators();
        
        // Reload
        loadBugList();
    });
}

/**
 * Delete a bug report
 * @param {number} bugId - Bug report ID
 */
async function deleteBug(bugId) {
    if (!confirm('Are you sure you want to delete this bug report?')) {
        return;
    }
    
    try {
        await BugAPI.deleteBug(bugId);
        Utils.displaySuccess('Bug report deleted successfully');
        loadBugList();
    } catch (error) {
        Utils.displayError('Failed to delete bug report: ' + error.message);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initBugList);
