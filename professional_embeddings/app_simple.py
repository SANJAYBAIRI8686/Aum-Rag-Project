#!/usr/bin/env python3
"""
AUM College RAG Chatbot - Simplified Version
A production-quality Retrieval-Augmented Generation application for querying college information.

This version uses ChromaDB's built-in embedding function to avoid downloading additional models.
"""

import os
import sys
import time
from typing import List, Dict, Any

# Third-party imports
from dotenv import load_dotenv
import chromadb
from chromadb.config import Settings

# LangChain imports
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain.chains import RetrievalQA
from langchain.schema import Document
from langchain.schema.retriever import BaseRetriever

# Configure logging for better user experience
import logging
logging.basicConfig(level=logging.WARNING)  # Suppress verbose LangChain logs


def setup_rag_chain():
    """
    Initialize and configure the complete RAG chain.
    
    This function handles:
    - Environment variable loading and API key validation
    - ChromaDB connection and direct retrieval
    - LLM initialization with Gemini 2.5 Flash
    - Simple RetrievalQA chain creation
    
    Returns:
        RetrievalQA: Fully configured RAG chain ready for queries
        
    Raises:
        SystemExit: If API key is missing or ChromaDB connection fails
    """
    
    print("🚀 Initializing AUM College RAG Chatbot...")
    
    # Step 1: Load Environment Variables and Validate API Key
    print("📋 Loading environment variables...")
    load_dotenv()
    
    google_api_key = os.getenv('GOOGLE_API_KEY')
    if not google_api_key:
        print("❌ ERROR: GOOGLE_API_KEY not found in environment variables!")
        print("💡 Please create a .env file with: GOOGLE_API_KEY=your_api_key_here")
        sys.exit(1)
    
    print("✅ Google API key loaded successfully")
    
    # Step 2: Connect to ChromaDB Vector Store
    print("🗄️  Connecting to ChromaDB vector store...")
    try:
        # Initialize ChromaDB client
        chroma_client = chromadb.PersistentClient(
            path="./college_db",
            settings=Settings(anonymized_telemetry=False)
        )
        
        # Get the collection
        collection = chroma_client.get_collection(name="college_info")
        
        # Verify connection by checking document count
        doc_count = collection.count()
        print(f"✅ Connected to ChromaDB with {doc_count} documents")
        
    except Exception as e:
        print(f"❌ ERROR: Failed to connect to ChromaDB: {e}")
        print("💡 Make sure the college_db directory exists and contains your data")
        sys.exit(1)
    
    # Step 3: Initialize Language Model (Gemini 2.5 Flash)
    print("🤖 Initializing Gemini 2.5 Flash language model...")
    try:
        llm = ChatGoogleGenerativeAI(
            model="gemini-2.5-flash",
            google_api_key=google_api_key,
            temperature=0.1,  # Low temperature for factual responses
            max_output_tokens=1000  # Reasonable response length
        )
        print("✅ Gemini 2.5 Flash initialized successfully")
    except Exception as e:
        print(f"❌ ERROR: Failed to initialize Gemini: {e}")
        print("💡 Please check your API key and internet connection")
        sys.exit(1)
    
    # Step 4: Create Simple Retriever Class
    print("🔍 Creating document retriever...")
    
    class SimpleRetriever(BaseRetriever):
        collection: Any
        k: int = 3
        
        def __init__(self, collection, k=3):
            super().__init__()
            self.collection = collection
            self.k = k
        
        def _get_relevant_documents(self, query: str, *, run_manager=None):
            """Retrieve relevant documents using ChromaDB's query method"""
            try:
                # Use ChromaDB's query method directly
                results = self.collection.query(
                    query_texts=[query],
                    n_results=self.k,
                    include=['documents', 'metadatas', 'distances']
                )
                
                # Convert to LangChain Document format
                documents = []
                for i, (doc_text, metadata, distance) in enumerate(zip(
                    results['documents'][0],
                    results['metadatas'][0], 
                    results['distances'][0]
                )):
                    # Create LangChain Document
                    doc = Document(
                        page_content=doc_text,
                        metadata={
                            **metadata,
                            'distance': distance,
                            'rank': i + 1
                        }
                    )
                    documents.append(doc)
                
                return documents
                
            except Exception as e:
                print(f"❌ Error retrieving documents: {e}")
                return []
    
    retriever = SimpleRetriever(collection, k=3)
    print("✅ Retriever configured successfully")
    
    # Step 5: Create RetrievalQA Chain
    print("⛓️  Creating RAG chain...")
    try:
        rag_chain = RetrievalQA.from_chain_type(
            llm=llm,
            chain_type="stuff",
            retriever=retriever,
            return_source_documents=True,
            verbose=False  # Keep output clean
        )
        print("✅ RAG chain created successfully")
    except Exception as e:
        print(f"❌ ERROR: Failed to create RAG chain: {e}")
        sys.exit(1)
    
    print("🎉 RAG chatbot setup complete! Ready to answer questions about AUM.")
    print("=" * 60)
    
    return rag_chain


def format_source_documents(source_docs: List[Document]) -> str:
    """
    Format source documents for display.
    
    Args:
        source_docs: List of Document objects from the retriever
        
    Returns:
        str: Formatted string of source documents
    """
    if not source_docs:
        return "No sources available"
    
    formatted_sources = []
    for i, doc in enumerate(source_docs, 1):
        # Extract metadata
        metadata = doc.metadata
        title = metadata.get('title', 'Unknown Title')
        url = metadata.get('url', 'No URL available')
        page_type = metadata.get('page_type', 'Unknown Type')
        distance = metadata.get('distance', 0)
        
        # Truncate content for readability
        content = doc.page_content
        if len(content) > 200:
            content = content[:200] + "..."
        
        source_text = f"""
📄 Source {i} (Distance: {distance:.4f}):
   Title: {title}
   URL: {url}
   Type: {page_type}
   Content: {content}
"""
        formatted_sources.append(source_text)
    
    return "\n".join(formatted_sources)


def main():
    """
    Main entry point for the RAG chatbot application.
    
    Creates the command-line interface and handles user interactions.
    """
    
    # Initialize the RAG chain
    try:
        rag_chain = setup_rag_chain()
    except SystemExit:
        return
    except Exception as e:
        print(f"❌ Unexpected error during setup: {e}")
        return
    
    # Welcome message
    print("\n🎓 Welcome to the AUM College Information Chatbot!")
    print("Ask me anything about Auburn University at Montgomery.")
    print("Type 'exit' to quit the application.\n")
    
    # Main interaction loop
    while True:
        try:
            # Get user input
            user_question = input("\nAsk a question about AUM (or type 'exit' to quit): ").strip()
            
            # Check for exit command
            if user_question.lower() in ['exit', 'quit', 'bye']:
                print("\n👋 Thank you for using the AUM College Chatbot. Goodbye!")
                break
            
            # Skip empty inputs
            if not user_question:
                print("Please enter a question.")
                continue
            
            # Process the query
            print("\n🤔 Thinking...")
            start_time = time.time()
            
            try:
                # Query the RAG chain
                result = rag_chain({"query": user_question})
                
                processing_time = time.time() - start_time
                
                # Display the answer
                print(f"\n--- Answer ---")
                print(result['result'])
                
                # Display processing time
                print(f"\n⏱️  Response generated in {processing_time:.2f} seconds")
                
                # Display source documents
                if 'source_documents' in result:
                    print(f"\n--- Sources ---")
                    sources = format_source_documents(result['source_documents'])
                    print(sources)
                
            except Exception as e:
                print(f"❌ Error processing your question: {e}")
                print("💡 Please try rephrasing your question or check your internet connection.")
                continue
                
        except KeyboardInterrupt:
            print("\n\n👋 Chatbot interrupted by user. Goodbye!")
            break
        except Exception as e:
            print(f"❌ Unexpected error: {e}")
            continue


if __name__ == "__main__":
    main()
