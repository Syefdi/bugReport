"""
Application Configuration
Contains settings for file uploads and other app-wide configs
"""
import os

# File Upload Configuration
UPLOAD_DIR = os.path.join(os.getcwd(), "uploads", "bug_attachments")
MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB in bytes

ALLOWED_EXTENSIONS = {
    'png', 'jpg', 'jpeg', 'gif', 'bmp',  # Images
    'pdf',  # PDF
    'doc', 'docx',  # Word documents
    'txt',  # Text files
    'zip', 'rar', '7z',  # Archives
    'mp4', 'avi', 'mov'  # Videos
}

ALLOWED_MIME_TYPES = {
    'image/png',
    'image/jpeg',
    'image/gif',
    'image/bmp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'application/zip',
    'application/x-rar-compressed',
    'application/x-7z-compressed',
    'video/mp4',
    'video/x-msvideo',
    'video/quicktime'
}

# Create upload directory if not exists
os.makedirs(UPLOAD_DIR, exist_ok=True)
