#!/usr/bin/env python3
"""
Test Gemini directly with google-generativeai
"""

import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()
google_api_key = os.getenv('GOOGLE_API_KEY')
print(f"✅ API Key loaded: {google_api_key[:10]}...")

try:
    import google.generativeai as genai
    
    # Configure the API
    genai.configure(api_key=google_api_key)
    
    # List available models
    print("📋 Available models:")
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"  - {m.name}")
    
    # Test with gemini-1.5-flash
    model = genai.GenerativeModel('gemini-1.5-flash')
    response = model.generate_content("Hello, say 'Test successful'")
    print(f"✅ Direct Gemini test response: {response.text}")
    
except Exception as e:
    print(f"❌ Direct Gemini error: {e}")
    import traceback
    traceback.print_exc()

print("🎉 Direct Gemini test completed!")



