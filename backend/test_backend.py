#!/usr/bin/env python3
"""
Test script for the AUM RAG Chatbot FastAPI backend
"""

import requests
import json
import time

def test_backend():
    """Test the FastAPI backend endpoints"""
    base_url = "http://127.0.0.1:8000"
    
    print("🧪 Testing AUM RAG Chatbot Backend")
    print("=" * 50)
    
    # Test 1: Health Check
    print("\n1. Testing health check endpoint...")
    try:
        response = requests.get(f"{base_url}/")
        if response.status_code == 200:
            print("✅ Health check passed")
            print(f"   Response: {response.json()}")
        else:
            print(f"❌ Health check failed: {response.status_code}")
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Is the server running?")
        return False
    
    # Test 2: Detailed Health Check
    print("\n2. Testing detailed health check...")
    try:
        response = requests.get(f"{base_url}/health")
        if response.status_code == 200:
            print("✅ Detailed health check passed")
            health_data = response.json()
            print(f"   RAG chain loaded: {health_data.get('rag_chain_loaded', 'Unknown')}")
        else:
            print(f"❌ Detailed health check failed: {response.status_code}")
    except Exception as e:
        print(f"❌ Error in detailed health check: {e}")
    
    # Test 3: Ask a Question
    print("\n3. Testing /ask endpoint...")
    test_questions = [
        "What is Auburn University at Montgomery?",
        "How do I apply for admission?",
        "What programs are available?"
    ]
    
    for i, question in enumerate(test_questions, 1):
        print(f"\n   Test {i}: {question}")
        try:
            response = requests.post(
                f"{base_url}/ask",
                json={"question": question},
                timeout=30
            )
            
            if response.status_code == 200:
                data = response.json()
                answer = data.get('answer', 'No answer')
                sources = data.get('sources', [])
                
                print(f"   ✅ Success!")
                print(f"   📝 Answer length: {len(answer)} characters")
                print(f"   📚 Sources found: {len(sources)}")
                print(f"   💬 Answer preview: {answer[:100]}...")
            else:
                print(f"   ❌ Failed with status {response.status_code}")
                print(f"   📄 Error: {response.text}")
                
        except requests.exceptions.Timeout:
            print("   ⏰ Request timed out (30s)")
        except Exception as e:
            print(f"   ❌ Error: {e}")
    
    # Test 4: Error Handling
    print("\n4. Testing error handling...")
    
    # Empty question
    try:
        response = requests.post(f"{base_url}/ask", json={"question": ""})
        if response.status_code == 400:
            print("   ✅ Empty question properly rejected")
        else:
            print(f"   ❌ Empty question not rejected: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Error testing empty question: {e}")
    
    # Invalid JSON
    try:
        response = requests.post(f"{base_url}/ask", json={"invalid": "data"})
        print(f"   📊 Invalid JSON response: {response.status_code}")
    except Exception as e:
        print(f"   ❌ Error testing invalid JSON: {e}")
    
    print("\n🎉 Backend testing completed!")
    print("\n📋 Summary:")
    print("- Backend should be running on http://127.0.0.1:8000")
    print("- React frontend should connect to this backend")
    print("- Check http://127.0.0.1:8000/docs for API documentation")

if __name__ == "__main__":
    test_backend()


