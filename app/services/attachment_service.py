"""
Attachment Service
Handles file upload, storage, and retrieval
"""
import os
import uuid
from typing import List
from fastapi import UploadFile, HTTPException, status
from sqlalchemy.orm import Session

from app.models.attachment import Attachment
from app.config import UPLOAD_DIR, MAX_FILE_SIZE, ALLOWED_MIME_TYPES


class AttachmentService:
    """Service for file attachment operations"""
    
    def __init__(self, db: Session):
        self.db = db
    
    async def save_attachment(
        self, 
        bug_report_id: int, 
        file: UploadFile
    ) -> Attachment:
        """
        Save uploaded file and create attachment record
        
        Args:
            bug_report_id: ID of the bug report
            file: Uploaded file
            
        Returns:
            Created attachment record
            
        Raises:
            HTTPException: If validation fails
        """
        # Validate file type
        if file.content_type not in ALLOWED_MIME_TYPES:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File type {file.content_type} not allowed"
            )
        
        # Read file content
        content = await file.read()
        file_size = len(content)
        
        # Validate file size
        if file_size > MAX_FILE_SIZE:
            max_mb = MAX_FILE_SIZE / (1024 * 1024)
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"File size exceeds maximum limit of {max_mb}MB"
            )
        
        if file_size == 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="File is empty"
            )
        
        # Generate unique filename
        file_extension = os.path.splitext(file.filename)[1].lower()
        stored_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(UPLOAD_DIR, stored_filename)
        
        # Save file to disk
        try:
            with open(file_path, 'wb') as f:
                f.write(content)
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to save file: {str(e)}"
            )
        
        # Create attachment record
        attachment = Attachment(
            bug_report_id=bug_report_id,
            filename=file.filename,
            stored_filename=stored_filename,
            file_path=file_path,
            file_size=file_size,
            content_type=file.content_type
        )
        
        try:
            self.db.add(attachment)
            self.db.commit()
            self.db.refresh(attachment)
            return attachment
        except Exception as e:
            # Rollback database and delete file if db operation fails
            self.db.rollback()
            if os.path.exists(file_path):
                os.remove(file_path)
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to save attachment record: {str(e)}"
            )
    
    def get_attachment(self, attachment_id: int) -> Attachment:
        """
        Get attachment by ID
        
        Args:
            attachment_id: Attachment ID
            
        Returns:
            Attachment record
            
        Raises:
            HTTPException: If attachment not found
        """
        attachment = self.db.query(Attachment).filter(
            Attachment.id == attachment_id
        ).first()
        
        if not attachment:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Attachment not found"
            )
        
        return attachment
    
    def delete_attachment(self, attachment_id: int) -> bool:
        """
        Delete attachment file and record
        
        Args:
            attachment_id: Attachment ID
            
        Returns:
            True if deleted successfully
            
        Raises:
            HTTPException: If attachment not found or delete fails
        """
        attachment = self.get_attachment(attachment_id)
        
        # Delete file from disk
        try:
            if os.path.exists(attachment.file_path):
                os.remove(attachment.file_path)
        except Exception as e:
            print(f"Warning: Failed to delete file from disk: {e}")
        
        # Delete record from database
        try:
            self.db.delete(attachment)
            self.db.commit()
            return True
        except Exception as e:
            self.db.rollback()
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to delete attachment: {str(e)}"
            )
    
    def get_bug_attachments(self, bug_report_id: int) -> List[Attachment]:
        """
        Get all attachments for a bug report
        
        Args:
            bug_report_id: Bug report ID
            
        Returns:
            List of attachments ordered by creation time
        """
        return self.db.query(Attachment).filter(
            Attachment.bug_report_id == bug_report_id
        ).order_by(Attachment.created_at).all()
