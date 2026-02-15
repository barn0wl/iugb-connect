from pydantic import BaseModel, Field
from datetime import datetime
from typing import Optional

class ReviewBase(BaseModel):
    teacher_id: int
    course_name: str
    rating: float = Field(..., ge=1, le=5)
    comment: Optional[str] = None
    difficulty: Optional[int] = Field(None, ge=1, le=5)
    would_take_again: Optional[bool] = None
    tips: Optional[str] = None

class ReviewCreate(ReviewBase):
    pass

class ReviewUpdate(BaseModel):
    rating: Optional[float] = Field(None, ge=1, le=5)
    comment: Optional[str] = None
    difficulty: Optional[int] = Field(None, ge=1, le=5)
    would_take_again: Optional[bool] = None
    tips: Optional[str] = None

class ReviewResponse(ReviewBase):
    id: int
    user_id: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

class TeacherBase(BaseModel):
    name: str
    department: Optional[str] = None

class TeacherCreate(TeacherBase):
    pass

class TeacherResponse(TeacherBase):
    id: int
    average_rating: float
    total_reviews: int
    created_at: datetime
    
    class Config:
        from_attributes = True
