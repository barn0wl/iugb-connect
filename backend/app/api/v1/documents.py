from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db

router = APIRouter()

@router.post("/upload")
async def upload_document(db: Session = Depends(get_db)):
    """Upload a document (past exam, notes, etc.)"""
    # TODO: Implement in Week 5-6
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Document upload not yet implemented"
    )

@router.get("/")
async def get_documents(db: Session = Depends(get_db)):
    """Get all documents"""
    # TODO: Implement in Week 5-6
    return []
