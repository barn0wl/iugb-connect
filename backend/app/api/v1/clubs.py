from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.db.database import get_db

router = APIRouter()

@router.get("/")
async def get_clubs(db: Session = Depends(get_db)):
    """Get all clubs"""
    # TODO: Implement in Week 7-8
    return []

@router.post("/")
async def create_club(db: Session = Depends(get_db)):
    """Create a new club listing"""
    # TODO: Implement in Week 7-8
    raise HTTPException(
        status_code=status.HTTP_501_NOT_IMPLEMENTED,
        detail="Club creation not yet implemented"
    )

@router.get("/events")
async def get_events(db: Session = Depends(get_db)):
    """Get all events"""
    # TODO: Implement in Week 7-8
    return []
