# AUM RAG Chatbot - FastAPI Backend

This is the FastAPI backend server that powers the AUM RAG chatbot, integrating with the existing RAG chain from the `professional_embeddings` directory.

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- The `professional_embeddings` directory with working RAG setup
- ChromaDB database with college information

### Installation & Setup

1. **Install Dependencies**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

2. **Ensure RAG Setup is Ready**
   - Make sure `professional_embeddings/app.py` exists and works
   - Verify ChromaDB database is set up in `professional_embeddings/college_db/`
   - Ensure `.env` file with `GOOGLE_API_KEY` is in `professional_embeddings/`

3. **Start the Server**
   ```bash
   # Option 1: Direct execution
   python professional_embeddings.py
   
   # Option 2: Using the startup script
   python start_backend.py
   ```

4. **Verify Server is Running**
   - Backend: http://127.0.0.1:8000
   - API Documentation: http://127.0.0.1:8000/docs
   - Interactive API: http://127.0.0.1:8000/redoc

## 📡 API Endpoints

### POST /ask
Main endpoint for asking questions to the RAG chatbot.

**Request:**
```json
{
  "question": "What is the tuition for engineering programs?"
}
```

**Response:**
```json
{
  "answer": "Based on the available information...",
  "sources": [
    {
      "content": "Relevant text content...",
      "metadata": {
        "title": "Page Title",
        "url": "https://example.com"
      }
    }
  ]
}
```

### GET /
Health check endpoint.

**Response:**
```json
{
  "message": "AUM RAG Chatbot API is running!",
  "status": "healthy",
  "version": "1.0.0"
}
```

### GET /health
Detailed health check with RAG chain status.

### POST /ask-simple
Simplified endpoint that returns only the answer (for testing).

## 🔧 Configuration

### CORS Settings
The backend is configured to accept requests from:
- `http://localhost:3000` (React dev server)
- `http://127.0.0.1:3000` (Alternative localhost)
- `http://192.168.1.145:3000` (Network access)

### Environment Variables
The backend relies on environment variables from the `professional_embeddings` directory:
- `GOOGLE_API_KEY`: Required for Gemini LLM access

## 🐛 Troubleshooting

### Common Issues

1. **Import Error: RAG chain setup**
   ```
   ❌ Error importing RAG chain: No module named 'app'
   ```
   **Solution:** Ensure `professional_embeddings/app.py` exists and is accessible.

2. **ChromaDB Connection Error**
   ```
   ❌ Error initializing RAG chain: Collection college_info does not exist
   ```
   **Solution:** Run the ChromaDB ingestion script in `professional_embeddings/`

3. **Google API Key Error**
   ```
   ❌ Error initializing RAG chain: Invalid API key
   ```
   **Solution:** Check that `GOOGLE_API_KEY` is set in `professional_embeddings/.env`

4. **CORS Error in Frontend**
   ```
   Access to XMLHttpRequest has been blocked by CORS policy
   ```
   **Solution:** Ensure the frontend URL is in the CORS allow_origins list.

### Debug Mode
The server runs with auto-reload enabled for development. Check the console output for detailed error messages.

## 🔄 Integration with React Frontend

The backend is designed to work seamlessly with the React frontend:

1. **Frontend calls:** `POST http://127.0.0.1:8000/ask`
2. **Request format:** `{"question": "user question"}`
3. **Response format:** `{"answer": "...", "sources": [...]}`

The React frontend handles:
- User input and chat history
- API calls with proper error handling
- Display of answers and sources
- Loading states and timeouts

## 📊 Performance Considerations

- **Timeout:** 30 seconds for complex RAG queries
- **Auto-reload:** Enabled for development
- **Logging:** Detailed console output for debugging
- **Error Handling:** Comprehensive error responses

## 🛡️ Security Notes

- CORS is configured for development only
- For production, update CORS origins appropriately
- API keys should be stored securely
- Consider rate limiting for production use

## 📝 Development

### File Structure
```
backend/
├── professional_embeddings.py  # Main FastAPI application
├── requirements.txt            # Python dependencies
├── start_backend.py           # Startup script
└── README.md                  # This file
```

### Adding New Endpoints
1. Define Pydantic models for request/response
2. Create the endpoint function
3. Add proper error handling
4. Update this README

### Testing
Use the interactive API documentation at http://127.0.0.1:8000/docs to test endpoints directly.


