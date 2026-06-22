/**
 * Bug List Page Module
 * Handles bug list rendering, filtering, searching, and sorting
 */

let currentFilters = {
    severity: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
    status: ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED'],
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
    setupStatCardListeners();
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
    
    // Update pill buttons
    updatePillButtons();
}

/**
 * Update pill buttons based on current filters
 */
function updatePillButtons() {
    document.querySelectorAll('.severity-filter').forEach(pill => {
        const value = pill.getAttribute('data-value');
        if (currentFilters.severity.includes(value)) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
    
    document.querySelectorAll('.status-filter').forEach(pill => {
        const value = pill.getAttribute('data-value');
        if (currentFilters.status.includes(value)) {
            pill.classList.add('active');
        } else {
            pill.classList.remove('active');
        }
    });
}

/**
 * Load and render bug list
 */
async function loadBugList() {
    const tbody = document.getElementById('bug-list-body');
    const loadingState = document.getElementById('loading-state');
    
    // Show loading state
    if (loadingState) {
        loadingState.classList.remove('hidden');
    }
    
    try {
        const bugs = await BugAPI.getBugs(currentFilters);
        renderBugList(bugs);
        
        // Refresh dashboard stats
        Dashboard.loadStats();
        
        // Update URL
        Utils.updateQueryParams(currentFilters);
    } catch (error) {
        // Hide loading state on error
        if (loadingState) {
            loadingState.classList.add('hidden');
        }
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
    const loadingState = document.getElementById('loading-state');
    const isTester = Session.isTester();
    const isDeveloper = Session.isDeveloper();
    const currentUser = Session.getUsername();
    
    // Hide loading state
    if (loadingState) {
        loadingState.classList.add('hidden');
    }
    
    if (bugs.length === 0) {
        tbody.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }
    
    emptyState.classList.add('hidden');
    
    tbody.innerHTML = bugs.map((bug, index) => {
        // Tester: can edit/delete their own bugs
        // Developer: can only view (no edit/delete buttons)
        const isOwnBug = bug.reporter_name === currentUser;
        const canEdit = isTester && isOwnBug;
        const canDelete = isTester && isOwnBug;
        
        // Cap stagger animation at 10 items to avoid long delays
        const rowIndex = Math.min(index, 9);

        return `
        <tr style="--row-index: ${rowIndex}">
            <td data-label="Title" style="font-weight: 500;">${Utils.truncateText(bug.title, 50)}</td>
            <td data-label="Severity"><span class="badge">${bug.severity}</span></td>
            <td data-label="Status"><span class="badge">${bug.status}</span></td>
            <td data-label="Assigned To">${bug.assigned_to}</td>
            <td data-label="Created" style="color: var(--text-secondary);">${Utils.formatDate(bug.created_at)}</td>
            <td data-label="Actions">
                <div class="action-buttons">
                    <a href="/static/detail.html?id=${bug.id}" class="btn-icon btn-icon-view" title="View details" aria-label="View bug report: ${Utils.escapeHtml(bug.title)}">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                    </a>
                    ${canEdit ? `
                        <a href="/static/edit.html?id=${bug.id}" class="btn-icon btn-icon-edit" title="Edit" aria-label="Edit bug report: ${Utils.escapeHtml(bug.title)}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                            </svg>
                        </a>
                    ` : ''}
                    ${canDelete ? `
                        <button onclick="deleteBug(${bug.id})" class="btn-icon btn-icon-delete" title="Delete" aria-label="Delete bug report: ${Utils.escapeHtml(bug.title)}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                        </button>
                    ` : ''}
                </div>
            </td>
        </tr>
    `;
    }).join('');
}

/**
 * Setup filter pill button listeners
 */
function setupFilterListeners() {
    document.querySelectorAll('.severity-filter').forEach(pill => {
        pill.addEventListener('click', () => {
            pill.classList.toggle('active');
            updateFiltersFromPills();
            loadBugList();
        });
    });
    
    document.querySelectorAll('.status-filter').forEach(pill => {
        pill.addEventListener('click', () => {
            pill.classList.toggle('active');
            updateFiltersFromPills();
            loadBugList();
        });
    });
}

/**
 * Update filters from pill button state
 */
function updateFiltersFromPills() {
    currentFilters.severity = Array.from(document.querySelectorAll('.severity-filter.active'))
        .map(pill => pill.getAttribute('data-value'));
    
    currentFilters.status = Array.from(document.querySelectorAll('.status-filter.active'))
        .map(pill => pill.getAttribute('data-value'));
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
    document.querySelectorAll('th[data-sort] .sort-button').forEach(button => {
        button.addEventListener('click', () => {
            const th = button.closest('th');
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
    document.querySelectorAll('th[data-sort]').forEach(th => {
        const sortBy = th.getAttribute('data-sort');
        const indicator = th.querySelector('.sort-indicator');
        
        if (sortBy === currentFilters.sort_by) {
            const newAriaSort = currentFilters.sort_order === 'asc' ? 'ascending' : 'descending';
            th.setAttribute('aria-sort', newAriaSort);
            if (indicator) {
                indicator.textContent = currentFilters.sort_order === 'asc' ? '↑' : '↓';
            }
        } else {
            th.setAttribute('aria-sort', 'none');
            if (indicator) {
                indicator.textContent = '↕';
            }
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
            severity: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'],
            status: ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED'],
            search: '',
            sort_by: 'created_at',
            sort_order: 'desc'
        };
        
        // Update UI
        document.getElementById('search-input').value = '';
        updatePillButtons();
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
    const confirmed = await Utils.showConfirmDialog({
        title: 'Delete Bug Report',
        message: 'Are you sure you want to delete this bug report? This action cannot be undone.',
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
    });

    if (!confirmed) {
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

/**
 * Setup stat card click listeners
 */
function setupStatCardListeners() {
    document.querySelectorAll('.stat-card.clickable').forEach(card => {
        // Click handler
        card.addEventListener('click', () => {
            handleStatCardClick(card);
        });
        
        // Keyboard handler (Enter or Space)
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleStatCardClick(card);
            }
        });
    });
}

/**
 * Handle stat card click to filter bugs
 * @param {HTMLElement} card - The clicked stat card
 */
function handleStatCardClick(card) {
    const filterType = card.getAttribute('data-filter-type');
    const filterValue = card.getAttribute('data-filter-value');
    
    if (!filterType || !filterValue) return;
    
    // Reset filters to show only the clicked category
    if (filterType === 'status') {
        currentFilters.status = [filterValue];
        currentFilters.severity = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
    } else if (filterType === 'severity') {
        currentFilters.severity = [filterValue];
        currentFilters.status = ['OPEN', 'IN_PROGRESS', 'RESOLVED', 'CANCELLED'];
    }
    
    // Update UI
    updatePillButtons();
    
    // Reload list with new filters
    loadBugList();
    
    // Scroll to bug list smoothly
    const bugListSection = document.querySelector('.section');
    if (bugListSection) {
        bugListSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initBugList);
