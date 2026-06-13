/**
 * Attachment Upload Module
 * Handles file upload, preview, and management
 */

let selectedFiles = [];

/**
 * Initialize file upload
 */
function initFileUpload() {
    const fileInput = document.getElementById('file-input');
    const uploadArea = document.getElementById('file-upload-area');
    
    if (!fileInput || !uploadArea) return;
    
    // File input change
    fileInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop
    uploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadArea.classList.add('dragover');
    });
    
    uploadArea.addEventListener('dragleave', () => {
        uploadArea.classList.remove('dragover');
    });
    
    uploadArea.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadArea.classList.remove('dragover');
        
        const files = Array.from(e.dataTransfer.files);
        addFiles(files);
    });
}

/**
 * Handle file selection
 */
function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    addFiles(files);
    e.target.value = '';
}

/**
 * Add files to selection
 */
function addFiles(files) {
    const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    
    files.forEach(file => {
        // Validate file size
        if (file.size > MAX_FILE_SIZE) {
            if (typeof Utils !== 'undefined' && Utils.displayError) {
                Utils.displayError(`File ${file.name} exceeds 10MB limit`);
            } else {
                alert(`File ${file.name} exceeds 10MB limit`);
            }
            return;
        }
        
        if (file.size === 0) {
            if (typeof Utils !== 'undefined' && Utils.displayError) {
                Utils.displayError(`File ${file.name} is empty`);
            } else {
                alert(`File ${file.name} is empty`);
            }
            return;
        }
        
        // Add to list
        selectedFiles.push(file);
    });
    
    renderFilePreview();
}

/**
 * Render file preview
 */
function renderFilePreview() {
    const previewList = document.getElementById('file-preview-list');
    
    if (!previewList) return;
    
    previewList.innerHTML = selectedFiles.map((file, index) => {
        const isImage = file.type.startsWith('image/');
        const fileSize = formatFileSize(file.size);
        
        if (isImage) {
            const objectURL = URL.createObjectURL(file);
            return `
                <div class="file-preview-item">
                    <img src="${objectURL}" alt="${escapeHtml(file.name)}" onload="URL.revokeObjectURL(this.src)">
                    <div class="file-preview-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</div>
                    <div class="file-preview-size">${fileSize}</div>
                    <button type="button" class="file-preview-remove" onclick="removeFile(${index})" aria-label="Remove file">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            `;
        } else {
            return `
                <div class="file-preview-item">
                    <div class="file-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                            <polyline points="13 2 13 9 20 9"></polyline>
                        </svg>
                    </div>
                    <div class="file-preview-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</div>
                    <div class="file-preview-size">${fileSize}</div>
                    <button type="button" class="file-preview-remove" onclick="removeFile(${index})" aria-label="Remove file">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                        </svg>
                    </button>
                </div>
            `;
        }
    }).join('');
}

/**
 * Remove file from selection
 */
function removeFile(index) {
    selectedFiles.splice(index, 1);
    renderFilePreview();
}

/**
 * Upload all selected files
 * @param {number} bugReportId - Bug report ID
 * @returns {Promise<boolean>} True if all uploads succeeded
 */
async function uploadAttachments(bugReportId) {
    if (selectedFiles.length === 0) {
        return true;
    }
    
    const uploadPromises = selectedFiles.map(file => 
        uploadSingleFile(bugReportId, file)
    );
    
    try {
        await Promise.all(uploadPromises);
        return true;
    } catch (error) {
        console.error('Upload error:', error);
        if (typeof Utils !== 'undefined' && Utils.displayError) {
            Utils.displayError('Some files failed to upload: ' + error.message);
        }
        return false;
    }
}

/**
 * Upload single file
 * @param {number} bugReportId - Bug report ID
 * @param {File} file - File to upload
 * @returns {Promise<Object>} Upload response
 */
async function uploadSingleFile(bugReportId, file) {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await fetch(`/api/attachments/upload/${bugReportId}`, {
        method: 'POST',
        credentials: 'include',
        body: formData
    });
    
    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Upload failed' }));
        throw new Error(error.detail || `Failed to upload ${file.name}`);
    }
    
    return await response.json();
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
 * Clear selected files
 */
function clearSelectedFiles() {
    selectedFiles = [];
    const previewList = document.getElementById('file-preview-list');
    if (previewList) {
        previewList.innerHTML = '';
    }
}

// Initialize on page load
if (document.getElementById('file-upload-area')) {
    document.addEventListener('DOMContentLoaded', initFileUpload);
}
