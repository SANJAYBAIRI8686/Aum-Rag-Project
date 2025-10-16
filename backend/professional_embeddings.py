#!/usr/bin/env python3
"""
FastAPI Backend for AUM RAG Chatbot
Integrates with the existing RAG chain from professional_embeddings
"""

import os
import sys
from typing import List, Dict, Any
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import uvicorn

# Add the professional_embeddings directory to the path
professional_embeddings_path = os.path.join(os.path.dirname(__file__), '..', 'professional_embeddings')
sys.path.append(professional_embeddings_path)

# Set the working directory to professional_embeddings for ChromaDB
os.chdir(professional_embeddings_path)

try:
    from app import AUMRAGChatbot
    print("✅ Successfully imported AUMRAGChatbot")
except ImportError as e:
    print(f"❌ Error importing AUMRAGChatbot: {e}")
    print("Make sure the professional_embeddings/app.py file exists and is accessible")
    sys.exit(1)

# Initialize FastAPI app
app = FastAPI(
    title="AUM RAG Chatbot API",
    description="FastAPI backend for Auburn University at Montgomery RAG chatbot",
    version="1.0.0"
)

# Configure CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # React development server
        "http://127.0.0.1:3000",  # Alternative localhost
        "http://192.168.1.145:3000",  # Network access
    ],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
)

# Global variable to store the RAG chatbot
rag_chatbot = None

# Pydantic model for request validation
class ChatRequest(BaseModel):
    question: str

# Pydantic model for response
class ChatResponse(BaseModel):
    answer: str
    sources: List[Dict[str, Any]]

@app.on_event("startup")
async def startup_event():
    """Initialize the RAG chatbot when the application starts"""
    global rag_chatbot
    try:
        print("🚀 Initializing RAG chatbot...")
        rag_chatbot = AUMRAGChatbot()
        print("✅ RAG chatbot initialized successfully!")
    except Exception as e:
        print(f"❌ Error initializing RAG chatbot: {e}")
        raise HTTPException(status_code=500, detail="Failed to initialize RAG chatbot")

@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "AUM RAG Chatbot API is running!",
        "status": "healthy",
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    """Detailed health check"""
    return {
        "status": "healthy",
        "rag_chatbot_loaded": rag_chatbot is not None,
        "timestamp": "N/A"
    }

@app.post("/ask", response_model=ChatResponse)
async def ask_question(request: ChatRequest):
    """
    Main endpoint for asking questions to the RAG chatbot
    
    Args:
        request: ChatRequest containing the user's question
        
    Returns:
        ChatResponse containing the answer and sources
    """
    global rag_chatbot
    
    if rag_chatbot is None:
        raise HTTPException(
            status_code=500, 
            detail="RAG chatbot not initialized. Please check server logs."
        )
    
    if not request.question.strip():
        raise HTTPException(
            status_code=400, 
            detail="Question cannot be empty"
        )
    
    try:
        print(f"🤔 Processing question: {request.question}")
        
        # Use the RAG chatbot to process the question
        result = rag_chatbot.ask_question(request.question)
        
        # Extract answer and sources from the result
        answer = result.get('answer', 'No answer provided')
        sources = result.get('sources', [])
        
        # Format sources for the response
        formatted_sources = []
        for source in sources:
            source_info = {
                "content": source.get('content', ''),
                "metadata": source.get('metadata', {})
            }
            formatted_sources.append(source_info)
        
        print(f"✅ Question processed successfully. Answer length: {len(answer)} chars")
        
        return ChatResponse(
            answer=answer,
            sources=formatted_sources
        )
        
    except Exception as e:
        print(f"❌ Error processing question: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing question: {str(e)}"
        )

@app.post("/ask-simple")
async def ask_question_simple(request: ChatRequest):
    """
    Simplified endpoint that returns just the answer (for testing)
    """
    try:
        response = await ask_question(request)
        return {"answer": response.answer}
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    print("🚀 Starting AUM RAG Chatbot API server...")
    print("📡 Backend will be available at: http://127.0.0.1:8000")
    print("📖 API documentation at: http://127.0.0.1:8000/docs")
    print("🔧 Interactive API at: http://127.0.0.1:8000/redoc")
    
    uvicorn.run(
        "professional_embeddings:app",
        host="127.0.0.1",
        port=8000,
        reload=True,  # Enable auto-reload during development
        log_level="info"
    )
