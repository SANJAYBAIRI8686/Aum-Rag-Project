import React, { useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { FaUserCircle } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import { IoSearchOutline } from 'react-icons/io5';
import { IoAddOutline } from 'react-icons/io5';
import { SimpleBackground } from './components/ui/SimpleBackground';
import AnimatedGlowingSearchBar from './components/ui/AnimatedGlowingSearchBar';
import AnimatedAIChat from './components/ui/AnimatedAIChat';
import { AUMSidebar } from './components/ui/AUMSidebar';
import SignInModal from './components/ui/SignInModal';
import SettingsModal from './components/ui/SettingsModal';
import { Button } from './components/ui/NeonButton';
import ProfileDropdown from './components/ui/ProfileDropdown';

function App() {
  // State variables
  const [inputValue, setInputValue] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recentConversations, setRecentConversations] = useState([]);
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [isProcessingQuestion, setIsProcessingQuestion] = useState(false);

  // Example prompts for welcome screen
  const examplePrompts = [
    "What is the tuition for engineering programs?",
    "How do I apply for admission?",
    "What scholarships are available?",
    "Tell me about the computer science program"
  ];

  // Handle key press in textarea
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!inputValue.trim() || isLoading) return;

    console.log('🎯 Form submitted with:', inputValue);

    // Store the question for later use in recent conversations
    const questionText = inputValue;

    // Add user message to chat history
    const userMessage = { sender: 'user', text: inputValue, sources: [] };
    setChatHistory(prev => [...prev, userMessage]);

    // Clear input immediately to prevent double submission
    setInputValue('');

    setIsLoading(true);
    setIsProcessingQuestion(true);

        try {
      console.log('🚀 Sending question to backend:', inputValue);
      console.log('🌐 Backend URL: http://127.0.0.1:8000/ask');
      
      // Make API call to FastAPI backend
      const response = await axios.post('http://127.0.0.1:8000/ask', {
        question: inputValue
      }, {
        headers: {
          'Content-Type': 'application/json',
        },
        timeout: 30000, // 30 second timeout for RAG processing
      });

      console.log('✅ Received response from backend:', response.data);
      console.log('📊 Response status:', response.status);

      // Add bot response to chat history
      const botMessage = {
        sender: 'bot',
        text: response.data.answer || 'No answer provided',
        sources: response.data.sources || []
      };

      setChatHistory(prev => [...prev, botMessage]);

      // Add to recent conversations
      const conversationTitle = questionText.length > 50 ? questionText.substring(0, 50) + '...' : questionText;
      const newConversation = {
        id: Date.now(),
        title: conversationTitle,
        timestamp: new Date().toLocaleString(),
        messageCount: chatHistory.length + 2 // user message + bot message
      };
      
      setRecentConversations(prev => [newConversation, ...prev.slice(0, 9)]); // Keep only last 10

    } catch (error) {
      console.error('❌ API Error:', error);
      console.error('❌ Error details:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: error.config
      });

      let errorMessage = 'Sorry, I encountered an error.';

      if (error.response) {
        // Server responded with error status
        const status = error.response.status;
        const message = error.response.data?.detail || error.response.data?.message || 'Unknown server error';
        
        if (status === 500) {
          errorMessage = 'Server error occurred while processing your question. Please try again.';
        } else if (status === 400) {
          errorMessage = 'Invalid question format. Please try again.';
        } else if (status === 503) {
          errorMessage = 'Service temporarily unavailable. Please try again later.';
        } else {
          errorMessage = `Server error (${status}): ${message}`;
        }
      } else if (error.request) {
        // Network error - server not reachable
        errorMessage = 'Cannot connect to the server. Please make sure the backend is running on http://127.0.0.1:8000';
      } else if (error.code === 'ECONNABORTED') {
        // Timeout error
        errorMessage = 'Request timed out. The question might be too complex. Please try a simpler question.';
      } else {
        // Other error
        errorMessage = `Unexpected error: ${error.message}`;
      }

      // Add error message to chat history
      const errorBotMessage = {
        sender: 'bot',
        text: errorMessage,
        sources: []
      };

      setChatHistory(prev => [...prev, errorBotMessage]);
        } finally {
          setIsLoading(false);
          setIsProcessingQuestion(false);
        }
  };

  // Handle example prompt click
  const handleExamplePrompt = (prompt) => {
    setInputValue(prompt);
  };

  // Handle new chat
  const handleNewChat = () => {
    setChatHistory([]);
    setInputValue('');
    console.log('🆕 Started new chat');
  };

  // Handle authentication
  const handleSignIn = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    setShowSignInModal(false);
    console.log('✅ User signed in:', userData);
  };

  // Handle Google sign in
  const handleGoogleSignIn = () => {
    // Simulate Google sign in
    const mockUser = {
      name: "John Doe",
      email: "john.doe@gmail.com",
      provider: "google"
    };
    handleSignIn(mockUser);
  };

  // Handle logout
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    console.log('👋 User logged out');
  };

  // Handle profile click
  const handleProfileClick = () => {
    console.log('👤 Profile clicked');
    // Could open a profile modal or navigate to profile page
  };

  // Test function for debugging
  const testBackendConnection = async () => {
    console.log('🧪 Testing backend connection...');
    try {
      const response = await fetch('http://127.0.0.1:8000/');
      const data = await response.json();
      console.log('✅ Backend connection test successful:', data);
      return data;
    } catch (error) {
      console.error('❌ Backend connection test failed:', error);
      return null;
    }
  };

  // Make test function available globally for debugging
  window.testBackendConnection = testBackendConnection;

  return (
    <div style={{ backgroundColor: 'transparent', color: 'white', height: '100vh', display: 'flex', position: 'relative' }}>
      {/* Background */}
      <SimpleBackground />
        {/* Animated Sidebar */}
        <div style={{ position: 'relative', zIndex: 10 }}>
          <AUMSidebar
            onNewChat={handleNewChat}
            onSearchHistory={() => console.log('Search history clicked')}
            onSettings={() => setShowSettingsModal(true)}
            recentConversations={recentConversations}
            onConversationClick={(conversation) => console.log('Conversation clicked:', conversation)}
          />
        </div>

          {/* Main Chat Interface */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 10 }}>
                {/* Header with Sign In/Profile Button */}
                <div style={{ 
                  position: 'fixed', 
                  top: '20px', 
                  right: '20px', 
                  zIndex: 1000,
                  display: 'flex', 
                  justifyContent: 'flex-end', 
                  alignItems: 'center' 
                }}>
                  {isAuthenticated ? (
                    <ProfileDropdown
                      user={user}
                      onSettingsClick={() => setShowSettingsModal(true)}
                      onLogoutClick={handleLogout}
                      onProfileClick={handleProfileClick}
                    />
                  ) : (
                    <button
                      onClick={() => setShowSignInModal(true)}
                      style={{
                        width: '50px',
                        height: '50px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                        border: 'none',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 20px rgba(255, 107, 53, 0.4)',
                        transition: 'all 0.3s ease',
                        position: 'relative',
                        overflow: 'hidden'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.1)';
                        e.target.style.boxShadow = '0 6px 25px rgba(255, 107, 53, 0.6)';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)';
                        e.target.style.boxShadow = '0 4px 20px rgba(255, 107, 53, 0.4)';
                      }}
                    >
                      <span style={{ fontSize: '12px' }}>Sign In</span>
                    </button>
                  )}
                </div>

            {/* Chat Content */}
            <div style={{ flex: 1, overflowY: 'auto' }}>
              <div style={{ maxWidth: '896px', margin: '0 auto' }}>
            {chatHistory.length === 0 ? (
              // Welcome Screen
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '16px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <h2 style={{ fontSize: '30px', fontWeight: '600', marginBottom: '16px' }}>Welcome to AUM Assistant</h2>
                  <p style={{ color: '#9ca3af', fontSize: '18px', marginBottom: '32px' }}>Ask me anything about Auburn University at Montgomery!</p>
                  
                  {/* Example Prompts */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '12px', maxWidth: '512px' }}>
                    {examplePrompts.map((prompt, index) => (
                      <button
                        key={index}
                        onClick={() => handleExamplePrompt(prompt)}
                        style={{ 
                          padding: '16px', 
                          backgroundColor: '#1f2937', 
                          borderRadius: '8px', 
                          textAlign: 'left',
                          border: '1px solid #374151',
                          color: 'white',
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = '#374151';
                          e.target.style.borderColor = '#4b5563';
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = '#1f2937';
                          e.target.style.borderColor = '#374151';
                        }}
                      >
                        <p style={{ fontSize: '14px', margin: 0 }}>{prompt}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              // Chat History
              <div>
                {chatHistory.map((message, index) => (
                  <div key={index} style={{ padding: '24px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                      {/* Avatar */}
                      <div style={{ flexShrink: 0 }}>
                        {message.sender === 'user' ? (
                          <FaUserCircle style={{ fontSize: '36px', color: '#9ca3af' }} />
                                ) : (
                                  <div
                                    style={{
                                      width: '36px',
                                      height: '36px',
                                      borderRadius: '50%',
                                      background: isProcessingQuestion 
                                        ? 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff1744 100%)'
                                        : 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      fontSize: '14px',
                                      fontWeight: 'bold',
                                      color: 'white',
                                      boxShadow: isProcessingQuestion 
                                        ? '0 0 20px rgba(255, 107, 53, 0.8), 0 0 40px rgba(255, 23, 68, 0.6)'
                                        : '0 2px 10px rgba(255, 107, 53, 0.4)',
                                      animation: isProcessingQuestion 
                                        ? 'pulse 2s ease-in-out infinite, rotate 3s linear infinite'
                                        : 'none',
                                      transition: 'all 0.3s ease'
                                    }}
                                  >
                                    AUM
                                  </div>
                                )}
                      </div>
                      
                      {/* Message Content */}
                      <div style={{ flex: 1, minWidth: 0 }}>
                        {message.sender === 'user' ? (
                          <div style={{ color: 'white' }}>
                            <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{message.text}</p>
                          </div>
                        ) : (
                          <div style={{ color: '#f3f4f6' }}>
                            <ReactMarkdown>
                              {message.text}
                            </ReactMarkdown>
                            
                            {/* Display sources for bot messages */}
                            {message.sources && message.sources.length > 0 && (
                              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #374151' }}>
                                <p style={{ fontSize: '14px', color: '#9ca3af', marginBottom: '8px', margin: 0 }}>Sources:</p>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                  {message.sources.map((source, sourceIndex) => (
                                    <div key={sourceIndex} style={{ fontSize: '14px', color: '#9ca3af' }}>
                                      {source.title && <div>• {source.title}</div>}
                                      {source.url && <div style={{ color: '#60a5fa', fontSize: '12px', marginLeft: '8px' }}>{source.url}</div>}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Loading indicator */}
                {isLoading && (
                  <div style={{ padding: '24px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                      <div style={{ flexShrink: 0 }}>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 50%, #ff1744 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '14px',
                            fontWeight: 'bold',
                            color: 'white',
                            boxShadow: '0 0 20px rgba(255, 107, 53, 0.8), 0 0 40px rgba(255, 23, 68, 0.6)',
                            animation: 'pulse 2s ease-in-out infinite, rotate 3s linear infinite'
                          }}
                        >
                          AUM
                        </div>
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#9ca3af' }}>
                          <div style={{ 
                            animation: 'spin 1s linear infinite',
                            borderRadius: '50%',
                            height: '16px',
                            width: '16px',
                            borderBottom: '2px solid #ff6b35'
                          }}></div>
                          <span>Thinking...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Chat Input */}
        <div style={{ padding: '16px' }}>
          <div style={{ maxWidth: '896px', margin: '0 auto', display: 'flex', justifyContent: 'center' }}>
            <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <AnimatedAIChat
                placeholder="Ask me anything about AUM..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                onSubmit={handleSubmit}
                disabled={isLoading}
                style={{ minHeight: 'auto', padding: '0' }}
              />
            </form>
          </div>
        </div>
      </div>

              {/* Sign In Modal */}
              <SignInModal 
                isOpen={showSignInModal} 
                onClose={() => setShowSignInModal(false)}
                onSignIn={handleSignIn}
                onGoogleSignIn={handleGoogleSignIn}
              />

      {/* Settings Modal */}
      <SettingsModal 
        isOpen={showSettingsModal} 
        onClose={() => setShowSettingsModal(false)} 
      />
    </div>
  );
}

export default App;
