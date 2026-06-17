#!/bin/bash
# Bug Report Management Tool - Server Startup Script

echo "Starting Bug Report Management Tool..."
echo "========================================"
echo ""

# Activate virtual environment
source venv/bin/activate

# Run uvicorn server accessible from Windows
echo "Starting server on http://0.0.0.0:8000"
echo "Access from Windows browser:"
echo "  - http://localhost:8000"
echo "  - http://$(hostname -I | awk '{print $1}'):8000"
echo ""
echo "Press CTRL+C to stop the server"
echo ""

uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
