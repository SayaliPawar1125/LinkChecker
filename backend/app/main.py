
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.link_routes import router as link_router

app = FastAPI(
    title="LinkChecker API",
    description="A smart URL health checker",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"]
)

app.include_router(link_router)


@app.get("/")
async def root():
    return {
        "message": "Welcome to LinkGuard API",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}
