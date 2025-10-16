#!/usr/bin/env python3
"""
Test script for RAG application
"""

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
google_api_key = os.getenv('GOOGLE_API_KEY')
print(f"✅ API Key loaded: {google_api_key[:10]}...")

# Test ChromaDB connection
import chromadb
from chromadb.config import Settings

try:
    chroma_client = chromadb.PersistentClient(
        path="./college_db",
        settings=Settings(anonymized_telemetry=False)
    )
    print("✅ ChromaDB client created")
    
    collection = chroma_client.get_collection(name="college_info")
    doc_count = collection.count()
    print(f"✅ Collection found with {doc_count} documents")
    
except Exception as e:
    print(f"❌ ChromaDB error: {e}")

# Test Gemini
try:
    from langchain_google_genai import ChatGoogleGenerativeAI
    llm = ChatGoogleGenerativeAI(
        model="gemini-pro",
        google_api_key=google_api_key,
        temperature=0.1,
        max_output_tokens=100
    )
    print("✅ Gemini LLM initialized")
    
    # Simple test
    response = llm.invoke("Hello, say 'Test successful'")
    print(f"✅ Gemini test response: {response.content}")
    
except Exception as e:
    print(f"❌ Gemini error: {e}")

print("🎉 Basic components test completed!")
