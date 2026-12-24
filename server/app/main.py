from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import text
from sqlalchemy.exc import SQLAlchemyError

from app.core.config import settings
from app.database.session import engine


app = FastAPI(
    title=settings.app_name,
    description="Interactive AI scenario",
    version=settings.app_version,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "application": settings.app_name,
        "status": "running",
        "version": settings.app_version,
    }


@app.get("/api/health")
def health():
    database_connected = False

    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))
            database_connected = True

    except SQLAlchemyError:
        database_connected = False

    return {
        "status": "healthy" if database_connected else "degraded",
        "services": {
            "backend": True,
            "database": database_connected,
            "language_model": False,
            "image_generator": False,
        },
    }