from fastapi import FastAPI
from database import Base, engine
from auth import router as auth_router
from app import models


Base.metadata.create_all(bind=engine)

app = FastAPI(title="Data Visualization Dashboard API")

app.include_router(auth_router)

@app.get("/")
def root():
    return {"message": "Backend is running successfully!"}
