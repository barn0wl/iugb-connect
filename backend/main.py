from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.v1 import auth, reviews, documents, clubs

app = FastAPI(
    title="IUGB Connect API",
    description="Campus Resource and Knowledge-Sharing Platform API",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/v1/auth", tags=["Authentication"])
app.include_router(reviews.router, prefix="/api/v1/reviews", tags=["Reviews"])
app.include_router(documents.router, prefix="/api/v1/documents", tags=["Documents"])
app.include_router(clubs.router, prefix="/api/v1/clubs", tags=["Clubs"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to IUGB Connect API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy"}