from fastapi import FastAPI
from app.api.v1.api import app as api_app

app=api_app

@app.get("/")
def root():
    return{
        "status":"running",
        "service":"Autonomous Ai Helper"
        
    }