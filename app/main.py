"""
FastAPI Application Entry Point
Bug Report Management Tool
"""
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import RedirectResponse
from fastapi.middleware.cors import CORSMiddleware

from app.api.routers import bugs, dashboard, export, auth, attachments

# Create FastAPI application instance
app = FastAPI(
    title="Bug Report Management Tool",
    description="A web application for managing software bug reports",
    version="1.0.0"
)

# Configure CORS middleware for frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8000", "http://127.0.0.1:8000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers with /api prefix
app.include_router(auth.router, prefix="/api")
app.include_router(bugs.router, prefix="/api")
app.include_router(dashboard.router, prefix="/api")
app.include_router(export.router, prefix="/api")
app.include_router(attachments.router, prefix="/api")

# Mount static files directory
app.mount("/static", StaticFiles(directory="static"), name="static")


@app.get("/")
async def root():
    """Redirect root to login page"""
    return RedirectResponse(url="/static/login.html")


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
