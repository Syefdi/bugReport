/**
 * Export Module
 * Handles CSV export functionality
 */

/**
 * Initialize export functionality
 */
function initExport() {
    const exportBtn = document.getElementById('export-csv-btn');
    
    if (exportBtn) {
        exportBtn.addEventListener('click', handleExport);
    }
}

/**
 * Handle CSV export
 */
async function handleExport() {
    try {
        // Get current filters from bugList
        const filters = typeof currentFilters !== 'undefined' ? currentFilters : {};
        
        // Show loading state
        const exportBtn = document.getElementById('export-csv-btn');
        const originalText = exportBtn.textContent;
        exportBtn.disabled = true;
        exportBtn.textContent = 'Exporting...';
        
        // Request CSV export
        const blob = await BugAPI.exportCSV({
            severity: filters.severity,
            status: filters.status,
            search: filters.search
        });
        
        // Create download link
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        
        // Generate filename with timestamp
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
        a.download = `bug_report_export_${timestamp}.csv`;
        
        // Trigger download
        document.body.appendChild(a);
        a.click();
        
        // Cleanup
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
        
        // Show success message
        Utils.displaySuccess('CSV exported successfully');
        
        // Restore button
        exportBtn.disabled = false;
        exportBtn.textContent = originalText;
        
    } catch (error) {
        Utils.displayError('Failed to export CSV: ' + error.message);
        
        // Restore button
        const exportBtn = document.getElementById('export-csv-btn');
        exportBtn.disabled = false;
        exportBtn.textContent = 'Export CSV';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initExport);
