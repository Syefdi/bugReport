/**
 * Bug Detail Page Module
 * Handles bug detail view and audit trail rendering
 */

let bugId = null;

/**
 * Initialize bug detail page
 */
async function initBugDetail() {
    // Initialize session (will redirect to login if not authenticated)
    const session = await Session.init();
    if (!session) return;

    // Extract bug ID from URL
    const params = Utils.getQueryParams();
    bugId = parseInt(params.id);
    
    if (!bugId) {
        Utils.displayError('Invalid bug ID');
        setTimeout(() => window.location.href = '/static/index.html', 2000);
        return;
    }
    
    // Load bug data
    await loadBugDetail();
    
    // Load attachments
    await loadAttachments();
    
    // Setup delete button
    document.getElementById('delete-btn').addEventListener('click', handleDelete);
}

/**
 * Load and render bug detail
 */
async function loadBugDetail() {
    const loadingState = document.getElementById('loading-state');
    const detailContainer = document.getElementById('detail-container');
    
    try {
        const bug = await BugAPI.getBug(bugId);
        
        // Render bug details
        renderBugDetail(bug);
        
        // Render audit trail
        renderAuditTrail(bug.audit_trail || []);
        
        // Check permissions
        const isTester = Session.isTester();
        const isDeveloper = Session.isDeveloper();
        const isOwnBug = bug.reporter_name === Session.getUsername();
        
        // Tester: can edit/delete their own bugs
        // Developer: cannot edit/delete, only view and can update status
        const canEdit = isTester && isOwnBug;
        const canDelete = isTester && isOwnBug;

        // Update edit button
        const editBtn = document.getElementById('edit-btn');
        if (canEdit) {
            editBtn.href = `/static/edit.html?id=${bug.id}`;
        } else {
            editBtn.style.display = 'none';
        }

        // Update delete button
        const deleteBtn = document.getElementById('delete-btn');
        if (!canDelete) {
            deleteBtn.style.display = 'none';
        }
        
        // Show detail container
        loadingState.classList.add('hidden');
        detailContainer.classList.remove('hidden');
        
    } catch (error) {
        Utils.displayError('Failed to load bug report: ' + error.message);
        setTimeout(() => window.location.href = '/static/index.html', 2000);
    }
}

/**
 * Render bug detail information
 * @param {Object} bug - Bug report data
 */
function renderBugDetail(bug) {
    document.getElementById('bug-title').textContent = bug.title;
    document.getElementById('bug-description').textContent = bug.description;
    document.getElementById('bug-reporter').textContent = bug.reporter_name;
    document.getElementById('bug-assigned').textContent = bug.assigned_to;
    document.getElementById('bug-created').textContent = Utils.formatDate(bug.created_at);
    document.getElementById('bug-updated').textContent = Utils.formatDate(bug.updated_at);
    
    // Severity badge (minimal style)
    const severityBadge = document.getElementById('bug-severity');
    severityBadge.textContent = bug.severity;
    severityBadge.className = 'badge';
    
    // Status badge (minimal style)
    const statusBadge = document.getElementById('bug-status');
    statusBadge.textContent = bug.status;
    statusBadge.className = 'badge';
}

/**
 * Render audit trail
 * @param {Array} auditTrail - Array of audit entries
 */
function renderAuditTrail(auditTrail) {
    const auditContainer = document.getElementById('audit-trail');
    const auditEmpty = document.getElementById('audit-empty');
    
    if (auditTrail.length === 0) {
        auditEmpty.classList.remove('hidden');
        return;
    }
    
    auditEmpty.classList.add('hidden');
    
    auditContainer.innerHTML = auditTrail.map(entry => {
        const previousStatus = entry.previous_status || 'None';
        const isInitial = entry.previous_status === null;
        
        return `
            <div style="display: flex; gap: 12px; padding: 16px; background: #fafafa; border: 1px solid #e5e5e5; border-radius: 6px;">
                <div style="flex-shrink: 0; width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; background: ${isInitial ? '#1a1a1a' : '#d0d0d0'};"></div>
                <div style="flex: 1;">
                    <div style="font-size: 14px; color: #1a1a1a; margin-bottom: 4px;">
                        ${isInitial 
                            ? `<strong>Initial status:</strong> ${entry.new_status}`
                            : `<strong>Status changed:</strong> ${previousStatus} → ${entry.new_status}`
                        }
                    </div>
                    <div style="font-size: 13px; color: #666;">
                        ${Utils.formatDate(entry.changed_at)}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/**
 * Load and render attachments
 */
async function loadAttachments() {
    try {
        const response = await fetch(`/api/attachments/bug/${bugId}`, {
            credentials: 'include'
        });
        
        if (!response.ok) return;
        
        const attachments = await response.json();
        
        if (attachments.length === 0) return;
        
        document.getElementById('attachments-section').style.display = 'block';
        
        const listEl = document.getElementById('attachments-list');
        listEl.innerHTML = attachments.map(att => {
            const isImage = att.content_type.startsWith('image/');
            const fileSize = formatFileSize(att.file_size);
            const downloadUrl = `/api/attachments/download/${att.id}`;
            
            return `
                <div class="attachment-item">
                    ${isImage ? `
                        <img src="${downloadUrl}" 
                             class="attachment-thumbnail" 
                             alt="${escapeHtml(att.filename)}"
                             onclick="openImageViewer('${downloadUrl}', '${escapeHtml(att.filename)}')"
                             title="Click to view full size">
                    ` : `
                        <div class="attachment-icon">
                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                                <polyline points="13 2 13 9 20 9"></polyline>
                            </svg>
                        </div>
                    `}
                    <div class="attachment-info">
                        <div class="attachment-name">${escapeHtml(att.filename)}</div>
                        <div class="attachment-meta">${fileSize} • ${new Date(att.created_at).toLocaleDateString()}</div>
                    </div>
                    <div class="attachment-actions">
                        <a href="${downloadUrl}" 
                           class="btn-icon btn-icon-view" 
                           download="${escapeHtml(att.filename)}"
                           title="Download">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7 10 12 15 17 10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                        </a>
                    </div>
                </div>
            `;
        }).join('');
        
    } catch (error) {
        console.error('Failed to load attachments:', error);
    }
}

/**
 * Format file size
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * Handle delete button click
 */
async function handleDelete() {
    const confirmed = await Utils.showConfirmDialog({
        title: 'Delete Bug Report',
        message: 'Are you sure you want to delete this bug report? This action cannot be undone and all associated data will be permanently removed.',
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
        setTimeout(() => window.location.href = '/static/index.html', 1000);
    } catch (error) {
        Utils.displayError('Failed to delete bug report: ' + error.message);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initBugDetail);
