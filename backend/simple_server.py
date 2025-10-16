#!/usr/bin/env python3
"""
Simple FastAPI server for testing the backend integration
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

# Initialize FastAPI app
app = FastAPI(title="AUM RAG Chatbot API - Simple Test")

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
        "http://192.168.1.145:3000",
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    question: str

@app.get("/")
async def root():
    return {
        "message": "AUM RAG Chatbot API is running!",
        "status": "healthy",
        "version": "1.0.0-test"
    }

@app.post("/ask")
async def ask_question(request: ChatRequest):
    """Test endpoint that returns a mock response"""
    return {
        "answer": f"Test response for: {request.question}",
        "sources": [
            {
                "content": "This is a test source",
                "metadata": {"title": "Test Document", "url": "https://test.com"}
            }
        ]
    }

if __name__ == "__main__":
    print("🚀 Starting simple test server...")
    print("📡 Backend will be available at: http://127.0.0.1:8000")
    
    uvicorn.run(
        app,
        host="127.0.0.1",
        port=8000,
        log_level="info"
    )


