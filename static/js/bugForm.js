/**
 * Bug Form Module
 * Handles bug creation and editing forms
 */

const isEditMode = window.location.pathname.includes('edit.html');
let bugId = null;
let hasUnsavedChanges = false;
let initialFormData = {};

/**
 * Initialize bug form
 */
async function initBugForm() {
    // Initialize session (will redirect to login if not authenticated)
    const session = await Session.init();
    if (!session) return;

    // Load users for dropdown
    await loadUsers();

    if (isEditMode) {
        // Extract bug ID from URL
        const params = Utils.getQueryParams();
        bugId = parseInt(params.id);
        
        if (!bugId) {
            Utils.displayError('Invalid bug ID');
            setTimeout(() => window.location.href = '/static/index.html', 2000);
            return;
        }
        
        // Load existing bug data
        loadBugData();
    } else {
        // Show form immediately for create mode
        const formContainer = document.getElementById('form-container');
        if (formContainer) {
            formContainer.classList.remove('hidden');
        }
        
        // Capture initial state
        captureInitialFormData();
    }
    
    // Setup form submission
    document.getElementById('bug-form').addEventListener('submit', handleSubmit);
    
    // Setup character counters
    setupCharacterCounters();
    
    // Track form changes
    trackFormChanges();
    
    // Warn before leaving page with unsaved changes
    setupBeforeUnloadWarning();
}

/**
 * Load users for dropdown
 */
async function loadUsers() {
    const assignedToSelect = document.getElementById('assigned_to');
    
    try {
        const users = await BugAPI.getUsers();
        
        // Clear loading option
        assignedToSelect.innerHTML = '';
        
        // Add default option
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = 'Choose team member';
        defaultOption.disabled = true;
        defaultOption.selected = true;
        assignedToSelect.appendChild(defaultOption);
        
        // Add user options
        users.forEach(user => {
            const option = document.createElement('option');
            option.value = user.username;
            option.textContent = user.username;
            assignedToSelect.appendChild(option);
        });
        
    } catch (error) {
        console.error('Failed to load users:', error);
        assignedToSelect.innerHTML = '<option value="">Failed to load team members</option>';
        Utils.displayError('Failed to load team members list');
    }
}

/**
 * Load existing bug data for editing
 */
async function loadBugData() {
    const loadingState = document.getElementById('loading-state');
    const formContainer = document.getElementById('form-container');
    
    try {
        const bug = await BugAPI.getBug(bugId);
        
        // Populate form fields
        document.getElementById('bug-id').value = bug.id;
        document.getElementById('title').value = bug.title;
        document.getElementById('description').value = bug.description;
        document.getElementById('severity').value = bug.severity;
        document.getElementById('status').value = bug.status;
        document.getElementById('assigned_to').value = bug.assigned_to;
        
        // Update character counters
        updateCharacterCounters();
        
        // Capture initial state after loading
        captureInitialFormData();
        
        // Show form
        loadingState.classList.add('hidden');
        formContainer.classList.remove('hidden');
        
    } catch (error) {
        Utils.displayError('Failed to load bug report: ' + error.message);
        setTimeout(() => window.location.href = '/static/index.html', 2000);
    }
}

/**
 * Capture initial form data for change detection
 */
function captureInitialFormData() {
    initialFormData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        severity: document.getElementById('severity').value,
        status: document.getElementById('status').value,
        assigned_to: document.getElementById('assigned_to').value
    };
}

/**
 * Track form changes
 */
function trackFormChanges() {
    const form = document.getElementById('bug-form');
    const inputs = form.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            checkForChanges();
        });
        input.addEventListener('change', () => {
            checkForChanges();
        });
    });
}

/**
 * Check if form has unsaved changes
 */
function checkForChanges() {
    const currentData = {
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        severity: document.getElementById('severity').value,
        status: document.getElementById('status').value,
        assigned_to: document.getElementById('assigned_to').value
    };
    
    hasUnsavedChanges = JSON.stringify(currentData) !== JSON.stringify(initialFormData);
}

/**
 * Setup before unload warning
 */
function setupBeforeUnloadWarning() {
    window.addEventListener('beforeunload', (e) => {
        if (hasUnsavedChanges) {
            e.preventDefault();
            e.returnValue = '';
            return '';
        }
    });
    
    // Intercept back button and cancel button
    const cancelBtn = document.querySelector('a[href="/static/index.html"]');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', async (e) => {
            if (hasUnsavedChanges) {
                e.preventDefault();
                const confirmed = await Utils.showConfirmDialog({
                    title: 'Unsaved Changes',
                    message: 'You have unsaved changes. Are you sure you want to leave? All changes will be lost.',
                    confirmText: 'Leave',
                    cancelText: 'Stay',
                    type: 'warning'
                });
                
                if (confirmed) {
                    hasUnsavedChanges = false;
                    window.location.href = '/static/index.html';
                }
            }
        });
    }
}

/**
 * Setup character counters for text inputs
 */
function setupCharacterCounters() {
    const fields = [
        { id: 'title', countId: 'title-count', max: 200 },
        { id: 'description', countId: 'description-count', max: 5000 }
    ];
    
    fields.forEach(field => {
        const input = document.getElementById(field.id);
        if (input) {
            input.addEventListener('input', () => updateCharacterCounter(field.id, field.countId, field.max));
            // Initial update
            updateCharacterCounter(field.id, field.countId, field.max);
        }
    });
}

/**
 * Update character counter for a field
 * @param {string} fieldId - Input field ID
 * @param {string} countId - Counter element ID
 * @param {number} max - Maximum characters
 */
function updateCharacterCounter(fieldId, countId, max) {
    const input = document.getElementById(fieldId);
    const counter = document.getElementById(countId);
    
    if (input && counter) {
        const length = input.value.length;
        counter.textContent = `${length}/${max}`;
        
        // Change color if approaching limit
        if (length > max * 0.9) {
            counter.classList.add('text-red-600');
        } else {
            counter.classList.remove('text-red-600');
        }
    }
}

/**
 * Update all character counters
 */
function updateCharacterCounters() {
    updateCharacterCounter('title', 'title-count', 200);
    updateCharacterCounter('description', 'description-count', 5000);
}

/**
 * Handle form submission
 * @param {Event} e - Form submit event
 */
async function handleSubmit(e) {
    e.preventDefault();
    
    // Clear previous errors
    const errorMessages = document.getElementById('error-messages');
    const errorList = document.getElementById('error-list');
    errorMessages.classList.add('hidden');
    errorList.innerHTML = '';
    
    // Collect form data
    const formData = {
        title: document.getElementById('title').value.trim(),
        description: document.getElementById('description').value.trim(),
        severity: document.getElementById('severity').value,
        status: document.getElementById('status').value,
        assigned_to: document.getElementById('assigned_to').value.trim()
        // reporter_name is automatically set from authenticated user on backend
    };
    
    // Client-side validation
    const errors = validateFormData(formData);
    if (errors.length > 0) {
        displayErrors(errors);
        return;
    }
    
    // Disable submit button
    const submitBtn = e.target.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = isEditMode ? 'Updating...' : 'Creating...';
    
    try {
        if (isEditMode) {
            const bug = await BugAPI.updateBug(bugId, formData);
            
            // Upload new attachments if any selected
            if (typeof uploadAttachments === 'function' && typeof selectedFiles !== 'undefined' && selectedFiles.length > 0) {
                try {
                    await uploadAttachments(bugId);
                } catch (uploadError) {
                    console.error('Failed to upload some attachments:', uploadError);
                    // Continue anyway, bug was updated successfully
                }
            }
            
            Utils.displaySuccess('Bug report updated successfully');
        } else {
            const bug = await BugAPI.createBug(formData);
            
            // Upload attachments if any selected
            if (typeof uploadAttachments === 'function' && typeof selectedFiles !== 'undefined' && selectedFiles.length > 0) {
                try {
                    await uploadAttachments(bug.id);
                } catch (uploadError) {
                    console.error('Failed to upload some attachments:', uploadError);
                    // Continue anyway, bug was created successfully
                }
            }
            
            Utils.displaySuccess('Bug report created successfully');
        }
        
        // Clear unsaved changes flag before redirect
        hasUnsavedChanges = false;
        
        // Redirect to list page
        setTimeout(() => window.location.href = '/static/index.html', 1000);
        
    } catch (error) {
        displayErrors([error.message]);
        submitBtn.disabled = false;
        submitBtn.textContent = isEditMode ? 'Update Bug Report' : 'Create Bug Report';
    }
}

/**
 * Validate form data
 * @param {Object} data - Form data
 * @returns {Array} Array of error messages
 */
function validateFormData(data) {
    const errors = [];
    
    if (!data.title || data.title.length < 1) {
        errors.push('Title is required and must be at least 1 character');
    } else if (data.title.length > 200) {
        errors.push('Title must not exceed 200 characters');
    }
    
    if (!data.description || data.description.length < 1) {
        errors.push('Description is required and must be at least 1 character');
    } else if (data.description.length > 5000) {
        errors.push('Description must not exceed 5000 characters');
    }
    
    if (!data.severity) {
        errors.push('Severity is required');
    }
    
    if (!data.status) {
        errors.push('Status is required');
    }
    
    if (!data.assigned_to) {
        errors.push('Please select a user to assign this bug to');
    }
    
    return errors;
}

/**
 * Display validation errors
 * @param {Array} errors - Array of error messages
 */
function displayErrors(errors) {
    const errorMessages = document.getElementById('error-messages');
    const errorList = document.getElementById('error-list');
    
    errorList.innerHTML = errors.map(error => `<li>${error}</li>`).join('');
    errorMessages.classList.remove('hidden');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initBugForm);
