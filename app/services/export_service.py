"""
CSV Export Service
Business logic for exporting bug reports to CSV
"""
import csv
import io
from datetime import datetime
from typing import List
from app.schemas.bug_report import BugReportResponse


class ExportService:
    """
    Service for CSV export functionality
    
    Handles:
    - Generate RFC 4180 compliant CSV from bug reports
    - Proper escaping for special characters
    - Filename generation with timestamp
    
    Requirements: 9.1-9.7
    """
    
    @staticmethod
    def generate_csv(bug_reports: List[BugReportResponse]) -> str:
        """
        Generate CSV content from bug reports
        
        Creates RFC 4180 compliant CSV with proper escaping for:
        - Commas
        - Quotes
        - Newlines
        
        Args:
            bug_reports: List of bug reports to export
            
        Returns:
            CSV content as string
            
        Requirements: 9.2-9.6
        """
        # Create in-memory string buffer
        output = io.StringIO()
        
        # Define CSV columns
        fieldnames = [
            'id',
            'title',
            'description',
            'severity',
            'status',
            'assigned_to',
            'created_at'
        ]
        
        # Create CSV writer with RFC 4180 compliance
        writer = csv.DictWriter(
            output,
            fieldnames=fieldnames,
            quoting=csv.QUOTE_MINIMAL,
            lineterminator='\n'
        )
        
        # Write header
        writer.writeheader()
        
        # Write bug report rows
        for bug in bug_reports:
            writer.writerow({
                'id': bug.id,
                'title': bug.title,
                'description': bug.description,
                'severity': bug.severity.value,
                'status': bug.status.value,
                'assigned_to': bug.assigned_to,
                'created_at': bug.created_at.isoformat()  # ISO 8601 format
            })
        
        # Get CSV content
        csv_content = output.getvalue()
        output.close()
        
        return csv_content
    
    @staticmethod
    def generate_filename() -> str:
        """
        Generate filename with UTC timestamp
        
        Format: bug_report_export_YYYYMMDD_HHMMSS.csv
        
        Returns:
            Filename string
            
        Requirements: 9.1, 9.7
        """
        timestamp = datetime.utcnow().strftime("%Y%m%d_%H%M%S")
        return f"bug_report_export_{timestamp}.csv"
