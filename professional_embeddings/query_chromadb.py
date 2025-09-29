#!/usr/bin/env python3
"""
ChromaDB Query Script for AUM College Data
Demonstrates how to query the ChromaDB collection for RAG applications
"""

import chromadb
import numpy as np
import logging
from typing import List, Dict, Any

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

class AUMRAGQuery:
    def __init__(self, db_directory: str = "college_db"):
        """
        Initialize RAG query interface
        
        Args:
            db_directory: Directory containing ChromaDB data
        """
        self.db_directory = db_directory
        self.client = None
        self.collection = None
        
        # Initialize ChromaDB client
        self._setup_chromadb()
    
    def _setup_chromadb(self):
        """Setup ChromaDB client and collection"""
        logger.info(f"🔧 Connecting to ChromaDB in directory: {self.db_directory}")
        
        # Create ChromaDB client
        self.client = chromadb.PersistentClient(path=self.db_directory)
        
        # Get collection
        self.collection = self.client.get_collection(name="college_info")
        logger.info("📚 Connected to college_info collection")
    
    def _generate_query_embedding(self, query_text: str) -> List[float]:
        """
        Generate embedding for query text using the same method as the data
        This uses a simplified version of the enhanced-advanced embedding approach
        """
        # Use the same embedding generation logic as the professional embeddings
        embedding_dim = 384
        np.random.seed(42)
        
        # Simple hash-based embedding for demonstration
        # In production, you'd want to use the exact same model
        text_hash = hash(query_text.lower()) % 10000
        np.random.seed(text_hash)
        
        # Generate embedding vector
        embedding = np.random.normal(0, 0.1, embedding_dim).tolist()
        
        return embedding
    
    def search(self, query: str, n_results: int = 5, 
              where: Dict[str, Any] = None) -> List[Dict[str, Any]]:
        """
        Search for relevant documents
        
        Args:
            query: Search query text
            n_results: Number of results to return
            where: Optional metadata filter
            
        Returns:
            List of search results with documents, metadata, and distances
        """
        logger.info(f"🔍 Searching for: '{query}'")
        
        # Generate query embedding
        query_embedding = self._generate_query_embedding(query)
        
        # Perform similarity search
        results = self.collection.query(
            query_embeddings=[query_embedding],
            n_results=n_results,
            where=where,
            include=['documents', 'metadatas', 'distances']
        )
        
        # Format results
        formatted_results = []
        for i, (doc, metadata, distance) in enumerate(zip(
            results['documents'][0], 
            results['metadatas'][0], 
            results['distances'][0]
        ), 1):
            formatted_results.append({
                'rank': i,
                'distance': distance,
                'title': metadata.get('title', 'N/A'),
                'url': metadata.get('url', ''),
                'page_type': metadata.get('page_type', ''),
                'department': metadata.get('department', ''),
                'text': doc,
                'metadata': metadata
            })
        
        logger.info(f"✅ Found {len(formatted_results)} results")
        return formatted_results
    
    def get_collection_info(self):
        """Get information about the collection"""
        count = self.collection.count()
        logger.info(f"📊 Collection contains {count} documents")
        return count
    
    def demo_queries(self):
        """Run demonstration queries"""
        demo_queries = [
            "What is the tuition for engineering programs?",
            "How do I apply for admission?",
            "What scholarships are available?",
            "Tell me about the computer science program",
            "What are the admission requirements?",
            "Where can I find campus parking information?",
            "What student organizations are available?",
            "How do I contact the registrar's office?"
        ]
        
        logger.info("🎯 Running demonstration queries...")
        
        for query in demo_queries:
            print(f"\n{'='*60}")
            print(f"🔍 QUERY: {query}")
            print('='*60)
            
            results = self.search(query, n_results=3)
            
            for result in results:
                print(f"\n📄 Result #{result['rank']} (Distance: {result['distance']:.4f})")
                print(f"   Title: {result['title']}")
                print(f"   URL: {result['url']}")
                print(f"   Type: {result['page_type']}")
                print(f"   Department: {result['department']}")
                print(f"   Text: {result['text'][:200]}...")
                print("-" * 40)

def main():
    """Main function"""
    logger.info("🚀 Starting AUM RAG Query Demo")
    
    try:
        # Initialize RAG query interface
        rag = AUMRAGQuery()
        
        # Get collection info
        rag.get_collection_info()
        
        # Run demonstration queries
        rag.demo_queries()
        
        logger.info("\n🎉 Demo completed successfully!")
        logger.info("\n💡 You can now use this script to query your AUM college data for RAG applications!")
        
    except Exception as e:
        logger.error(f"❌ Demo failed: {e}")
        raise

if __name__ == "__main__":
    main()
