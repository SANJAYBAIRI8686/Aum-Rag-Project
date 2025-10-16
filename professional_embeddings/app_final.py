#!/usr/bin/env python3
"""
AUM College RAG Chatbot - Final Production Version
A production-quality Retrieval-Augmented Generation application for querying college information.

This version implements RAG logic directly without complex LangChain components to ensure reliability.
"""

import os
import sys
import time
from typing import List, Dict, Any

# Third-party imports
from dotenv import load_dotenv
import chromadb
from chromadb.config import Settings
from langchain_google_genai import ChatGoogleGenerativeAI

# Configure logging for better user experience
import logging
logging.basicConfig(level=logging.WARNING)  # Suppress verbose LangChain logs


class AUMRAGChatbot:
    """
    AUM College RAG Chatbot class that handles all RAG operations.
    """
    
    def __init__(self):
        """Initialize the RAG chatbot with all required components."""
        self.collection = None
        self.llm = None
        self.setup()
    
    def setup(self):
        """Setup all components of the RAG system."""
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
            self.collection = chroma_client.get_collection(name="college_info")
            
            # Verify connection by checking document count
            doc_count = self.collection.count()
            print(f"✅ Connected to ChromaDB with {doc_count} documents")
            
        except Exception as e:
            print(f"❌ ERROR: Failed to connect to ChromaDB: {e}")
            print("💡 Make sure the college_db directory exists and contains your data")
            sys.exit(1)
        
        # Step 3: Initialize Language Model (Gemini 2.5 Flash)
        print("🤖 Initializing Gemini 2.5 Flash language model...")
        try:
            self.llm = ChatGoogleGenerativeAI(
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
        
        print("🎉 RAG chatbot setup complete! Ready to answer questions about AUM.")
        print("=" * 60)
    
    def retrieve_documents(self, query: str, k: int = 3) -> List[Dict[str, Any]]:
        """
        Retrieve relevant documents from ChromaDB.
        
        Args:
            query: The user's question
            k: Number of documents to retrieve
            
        Returns:
            List of relevant documents with metadata
        """
        try:
            # Query ChromaDB for relevant documents
            results = self.collection.query(
                query_texts=[query],
                n_results=k,
                include=['documents', 'metadatas', 'distances']
            )
            
            # Format results
            documents = []
            for i, (doc_text, metadata, distance) in enumerate(zip(
                results['documents'][0],
                results['metadatas'][0], 
                results['distances'][0]
            )):
                documents.append({
                    'content': doc_text,
                    'metadata': metadata,
                    'distance': distance,
                    'rank': i + 1
                })
            
            return documents
            
        except Exception as e:
            print(f"❌ Error retrieving documents: {e}")
            return []
    
    def generate_response(self, query: str, documents: List[Dict[str, Any]]) -> str:
        """
        Generate a response using the LLM and retrieved documents.
        
        Args:
            query: The user's question
            documents: Retrieved relevant documents
            
        Returns:
            Generated response from the LLM
        """
        try:
            # Create context from retrieved documents
            context = ""
            for i, doc in enumerate(documents, 1):
                context += f"Source {i}: {doc['content'][:500]}...\n\n"
            
            # Create prompt for the LLM
            prompt = f"""You are a helpful assistant for Auburn University at Montgomery (AUM). 
Answer the user's question based on the provided context from AUM's website.

Context from AUM website:
{context}

User Question: {query}

Instructions:
- Answer based on the provided context
- Be helpful and accurate
- If the context doesn't contain enough information, say so
- Keep responses concise but informative
- Always be polite and professional

Answer:"""
            
            # Generate response using the LLM
            response = self.llm.invoke(prompt)
            return response.content
            
        except Exception as e:
            return f"❌ Error generating response: {e}"
    
    def ask_question(self, query: str) -> Dict[str, Any]:
        """
        Main method to ask a question and get a response.
        
        Args:
            query: The user's question
            
        Returns:
            Dictionary containing the response and source documents
        """
        print(f"🔍 Searching for relevant information...")
        
        # Retrieve relevant documents
        documents = self.retrieve_documents(query, k=3)
        
        if not documents:
            return {
                'answer': "I couldn't find relevant information in the AUM database. Please try rephrasing your question.",
                'sources': []
            }
        
        print(f"📚 Found {len(documents)} relevant documents")
        print("🤖 Generating response...")
        
        # Generate response
        answer = self.generate_response(query, documents)
        
        return {
            'answer': answer,
            'sources': documents
        }
    
    def format_sources(self, sources: List[Dict[str, Any]]) -> str:
        """Format source documents for display."""
        if not sources:
            return "No sources available"
        
        formatted_sources = []
        for source in sources:
            metadata = source['metadata']
            title = metadata.get('title', 'Unknown Title')
            url = metadata.get('url', 'No URL available')
            page_type = metadata.get('page_type', 'Unknown Type')
            distance = source['distance']
            
            # Truncate content for readability
            content = source['content']
            if len(content) > 200:
                content = content[:200] + "..."
            
            source_text = f"""
📄 Source {source['rank']} (Distance: {distance:.4f}):
   Title: {title}
   URL: {url}
   Type: {page_type}
   Content: {content}
"""
            formatted_sources.append(source_text)
        
        return "\n".join(formatted_sources)


def main():
    """Main entry point for the RAG chatbot application."""
    
    # Initialize the RAG chatbot
    try:
        chatbot = AUMRAGChatbot()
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
                # Ask the question
                result = chatbot.ask_question(user_question)
                
                processing_time = time.time() - start_time
                
                # Display the answer
                print(f"\n--- Answer ---")
                print(result['answer'])
                
                # Display processing time
                print(f"\n⏱️  Response generated in {processing_time:.2f} seconds")
                
                # Display source documents
                print(f"\n--- Sources ---")
                sources = chatbot.format_sources(result['sources'])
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



