from fastapi import FastAPI
from sqlalchemy import text
from fastapi.middleware.cors import CORSMiddleware
from app.database.database import Base, engine
from app.api.ai import router as ai_router
# Import models so SQLAlchemy detects tables
from app.models.hcp import HCP
from app.models.interaction import Interaction

from app.api.hcp import router as hcp_router

from app.api.interaction import router as interaction_router
from app.api.dashboard import router as dashboard_router
from app.api.auth import router as auth_router
from app.models.user import User
# Create database tables
Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI First CRM - HCP Module",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(hcp_router)
app.include_router(interaction_router)
app.include_router(dashboard_router)
app.include_router(ai_router)
app.include_router(auth_router)
@app.get("/")
def home():
    return {
        "message": "Welcome to AI First CRM HCP Module 🚀"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy"
    }


@app.get("/db-test")
def db_test():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "database": "Connected Successfully ✅"
        }

    except Exception as e:
        return {
            "error": str(e)
        }