from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base

class Review(Base):
    __tablename__ = "reviews"
    
    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    course_name = Column(String, nullable=False)
    rating = Column(Float, nullable=False)  # 1-5 stars
    comment = Column(Text)
    difficulty = Column(Integer)  # 1-5 scale
    would_take_again = Column(Integer)  # Boolean represented as 0 or 1
    tips = Column(Text)  # Tips for success in the course
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    # Relationships (will be fully configured later)
    # teacher = relationship("Teacher", back_populates="reviews")
    # user = relationship("User", back_populates="reviews")
