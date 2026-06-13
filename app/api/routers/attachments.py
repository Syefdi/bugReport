"""
Attachments API Router
REST API endpoints for file upload and download
"""
from fastapi import APIRouter, Depends, UploadFile, File, HTTPException, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from typing import List
import os

from app.database import get_db
from app.services.attachment_service import AttachmentService
from app.schemas.bug_report import AttachmentResponse
from app.dependencies import get_current_user
from app.models.user import User


router = APIRouter(prefix="/attachments", tags=["attachments"])


@router.post(
    "/upload/{bug_report_id}",
    response_model=AttachmentResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Upload file attachment"
)
async def upload_attachment(
    bug_report_id: int,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Upload a file attachment for a bug report
    
    Requirements:
    - User must be authenticated
    - Max file size: 10MB
    - Allowed types: images (PNG, JPG, GIF, BMP), PDF, documents (DOC, DOCX), 
      text files (TXT), archives (ZIP, RAR, 7Z), videos (MP4, AVI, MOV)
    
    Args:
        bug_report_id: ID of the bug report
        file: File to upload
        db: Database session
        current_user: Current authenticated user
        
    Returns:
        Attachment metadata including ID, filename, size, and content type
        
    Raises:
        400: Invalid file type or size
        401: Not authenticated
        500: Upload failed
    """
    try:
        service = AttachmentService(db)
        attachment = await service.save_attachment(bug_report_id, file)
        return AttachmentResponse.model_validate(attachment)
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Upload failed: {str(e)}"
        )


@router.get(
    "/download/{attachment_id}",
    summary="Download attachment file"
)
def download_attachment(
    attachment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Download an attachment file
    
    Requirements:
    - User must be authenticated
    
    Args:
        attachment_id: ID of the attachment
        db: Database session
        current_user: Current authenticated user
        
    Returns:
        File content with appropriate headers for download
        
    Raises:
        401: Not authenticated
        404: Attachment not found
        500: Download failed
    """
    try:
        service = AttachmentService(db)
        attachment = service.get_attachment(attachment_id)
        
        # Check if file exists
        if not os.path.exists(attachment.file_path):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="File not found on disk"
            )
        
        return FileResponse(
            path=attachment.file_path,
            filename=attachment.filename,
            media_type=attachment.content_type
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Download failed: {str(e)}"
        )


@router.delete(
    "/{attachment_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    summary="Delete attachment"
)
def delete_attachment(
    attachment_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Delete an attachment
    
    Requirements:
    - User must be authenticated
    
    Args:
        attachment_id: ID of the attachment to delete
        db: Database session
        current_user: Current authenticated user
        
    Returns:
        No content (204)
        
    Raises:
        401: Not authenticated
        404: Attachment not found
        500: Delete failed
    """
    try:
        service = AttachmentService(db)
        service.delete_attachment(attachment_id)
        return None
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Delete failed: {str(e)}"
        )


@router.get(
    "/bug/{bug_report_id}",
    response_model=List[AttachmentResponse],
    summary="Get bug attachments"
)
def get_bug_attachments(
    bug_report_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """
    Get all attachments for a bug report
    
    Requirements:
    - User must be authenticated
    
    Args:
        bug_report_id: ID of the bug report
        db: Database session
        current_user: Current authenticated user
        
    Returns:
        List of attachments ordered by creation time
        
    Raises:
        401: Not authenticated
    """
    try:
        service = AttachmentService(db)
        attachments = service.get_bug_attachments(bug_report_id)
        return [AttachmentResponse.model_validate(a) for a in attachments]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to fetch attachments: {str(e)}"
        )
