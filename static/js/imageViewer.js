/**
 * Image Viewer Module
 * Handles image preview modal with copy functionality
 */

let currentImageUrl = null;
let currentImageName = null;

/**
 * Initialize image viewer
 */
function initImageViewer() {
    // Create modal HTML if not exists
    if (!document.getElementById('image-viewer-modal')) {
        const modalHTML = `
            <div id="image-viewer-modal" class="image-viewer-overlay hidden">
                <div class="image-viewer-container">
                    <div class="image-viewer-header">
                        <span id="image-viewer-title" class="image-viewer-title"></span>
                        <div class="image-viewer-actions">
                            <button id="copy-image-btn" class="btn-icon" title="Copy Image">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                                </svg>
                            </button>
                            <a id="download-image-btn" class="btn-icon" title="Download" download>
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                            </a>
                            <button id="close-viewer-btn" class="btn-icon" title="Close">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <line x1="18" y1="6" x2="6" y2="18"></line>
                                    <line x1="6" y1="6" x2="18" y2="18"></line>
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div class="image-viewer-body">
                        <img id="image-viewer-img" src="" alt="Image preview">
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Setup event listeners
        document.getElementById('close-viewer-btn').addEventListener('click', closeImageViewer);
        document.getElementById('copy-image-btn').addEventListener('click', copyImage);
        document.getElementById('image-viewer-modal').addEventListener('click', (e) => {
            if (e.target.id === 'image-viewer-modal') {
                closeImageViewer();
            }
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !document.getElementById('image-viewer-modal').classList.contains('hidden')) {
                closeImageViewer();
            }
        });
    }
}

/**
 * Open image viewer
 * @param {string} imageUrl - URL of the image
 * @param {string} imageName - Name of the image file
 */
function openImageViewer(imageUrl, imageName) {
    initImageViewer();
    
    currentImageUrl = imageUrl;
    currentImageName = imageName;
    
    const modal = document.getElementById('image-viewer-modal');
    const img = document.getElementById('image-viewer-img');
    const title = document.getElementById('image-viewer-title');
    const downloadBtn = document.getElementById('download-image-btn');
    
    img.src = imageUrl;
    title.textContent = imageName;
    downloadBtn.href = imageUrl;
    downloadBtn.download = imageName;
    
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

/**
 * Close image viewer
 */
function closeImageViewer() {
    const modal = document.getElementById('image-viewer-modal');
    modal.classList.add('hidden');
    document.body.style.overflow = '';
    
    currentImageUrl = null;
    currentImageName = null;
}

/**
 * Copy image to clipboard
 */
async function copyImage() {
    if (!currentImageUrl) return;
    
    try {
        // Fetch the image
        const response = await fetch(currentImageUrl, {
            credentials: 'include'
        });
        const blob = await response.blob();
        
        // Copy to clipboard
        await navigator.clipboard.write([
            new ClipboardItem({
                [blob.type]: blob
            })
        ]);
        
        // Show success message
        showToast('Image copied to clipboard', 'success');
        
    } catch (error) {
        console.error('Failed to copy image:', error);
        
        // Fallback: copy image URL as text
        try {
            await navigator.clipboard.writeText(currentImageUrl);
            showToast('Image URL copied to clipboard', 'success');
        } catch (fallbackError) {
            showToast('Failed to copy image', 'error');
        }
    }
}

/**
 * Show toast notification
 * @param {string} message - Toast message
 * @param {string} type - Toast type (success/error)
 */
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }
    
    // Create toast
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
