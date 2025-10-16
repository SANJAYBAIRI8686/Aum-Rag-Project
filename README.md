# 🎓 AUM RAG Chatbot

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Latest-green.svg)](https://fastapi.tiangolo.com/)
[![ChromaDB](https://img.shields.io/badge/ChromaDB-Vector%20DB-purple.svg)](https://www.trychroma.com/)
[![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-orange.svg)](https://ai.google.dev/)
[![Netlify](https://img.shields.io/badge/Netlify-Deployed-blue.svg)](https://netlify.com/)

> An intelligent AI-powered chatbot for Auburn University at Montgomery, built with React, FastAPI, and RAG (Retrieval-Augmented Generation) technology.

## 🌟 Features

### 🤖 **Intelligent Conversations**
- **RAG-Powered**: Retrieval-Augmented Generation for accurate, contextual responses
- **AUM-Focused**: Specialized knowledge base with 767 university documents
- **Real-time Responses**: Fast, intelligent answers to student and visitor questions
- **Source Attribution**: Transparent information sources for every response

### 🎨 **Beautiful User Interface**
- **AUM Branding**: Complete orange-themed design matching university colors
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion powered micro-interactions
- **Modern UI**: Clean, professional interface inspired by Google Gemini

### 🔐 **Authentication System**
- **Google Sign-In**: One-click authentication integration
- **Profile Management**: User avatars and settings
- **Secure Sessions**: Persistent login with secure logout
- **User-Friendly**: Intuitive sign-in modal with animations

### ⚡ **Advanced Features**
- **Animated Logo**: Colorful AUM logo that responds during processing
- **Circular Navigation**: Modern circular sign-in button design
- **Settings Modal**: Comprehensive user preferences
- **Recent Conversations**: Chat history management

## 🏗️ Architecture

```mermaid
graph TB
    A[React Frontend] --> B[FastAPI Backend]
    B --> C[ChromaDB Vector Store]
    B --> D[Gemini 2.5 Flash LLM]
    C --> E[767 AUM Documents]
    D --> F[AI Responses]
    B --> F
    F --> A
    
    style A fill:#ff6b35,stroke:#fff,color:#fff
    style B fill:#009688,stroke:#fff,color:#fff
    style C fill:#7c3aed,stroke:#fff,color:#fff
    style D fill:#ff9800,stroke:#fff,color:#fff
```

## 🛠️ Technology Stack

### **Frontend**
- **React 19.1.1** - Modern UI framework
- **Tailwind CSS 3.4.17** - Utility-first styling
- **Framer Motion 12.23.22** - Smooth animations
- **Axios 1.12.2** - HTTP client
- **React Icons 5.5.0** - Icon library
- **React Markdown 10.1.0** - Rich text rendering

### **Backend**
- **FastAPI** - High-performance Python API
- **ChromaDB** - Vector database for embeddings
- **Google Gemini 2.5 Flash** - Large Language Model
- **LangChain** - LLM application framework
- **Sentence Transformers** - Text embeddings

### **Deployment**
- **Netlify** - Frontend hosting
- **GitHub** - Version control
- **Environment Variables** - Secure configuration

## 🚀 Quick Start

### **Prerequisites**
- Node.js 18+
- Python 3.8+
- Git

### **Frontend Setup**

```bash
# Clone the repository
git clone https://github.com/SANJAYBAIRI8686/Aum-Rag-Project.git
cd Aum-Rag-Project

# Install dependencies
cd aum
npm install

# Start development server
npm start
```

### **Backend Setup**

```bash
# Install Python dependencies
cd backend
pip install -r requirements.txt

# Install RAG dependencies
cd ../professional_embeddings
pip install -r requirements_rag.txt

# Set up environment variables
cp .env.example .env
# Add your GOOGLE_API_KEY to .env

# Start the backend server
python professional_embeddings.py
```

### **Access the Application**
- **Frontend**: http://localhost:3000
- **Backend API**: http://127.0.0.1:8000
- **API Docs**: http://127.0.0.1:8000/docs

## 📱 Usage

1. **Open the Application**: Navigate to the deployed URL or localhost:3000
2. **Sign In**: Click the circular orange "Sign In" button
3. **Choose Authentication**: Use Google sign-in or email/password
4. **Start Chatting**: Ask questions about AUM programs, admissions, campus life
5. **View Sources**: Check the source citations for each response

### **Example Questions**
- "What are the admission requirements for engineering programs?"
- "Tell me about the computer science department"
- "How do I apply for financial aid?"
- "What campus facilities are available for students?"

## 🔧 Configuration

### **Environment Variables**

Create a `.env` file in the `professional_embeddings/` directory:

```env
GOOGLE_API_KEY=your_gemini_api_key_here
```

### **Netlify Deployment**

The project includes `netlify.toml` configuration for automatic deployment:

- **Build Command**: `npm run build`
- **Publish Directory**: `aum/build/`
- **Redirects**: Configured for SPA routing

## 📊 Data & Knowledge Base

### **Content Sources**
- **Academic Programs**: Course catalogs, degree requirements
- **Admissions**: Application processes, deadlines, requirements
- **Campus Life**: Student services, facilities, activities
- **Administrative**: Policies, procedures, contact information

### **Vector Database**
- **Documents**: 767 processed AUM documents
- **Embeddings**: 384-dimensional vectors
- **Search**: Cosine similarity for relevance
- **Storage**: Persistent ChromaDB with SQLite backend

## 🎨 UI Components

### **Core Components**
- `AnimatedAIChat` - Main chat interface
- `SignInModal` - Authentication modal
- `ProfileDropdown` - User profile management
- `SettingsModal` - User preferences
- `AUMSidebar` - Navigation sidebar

### **Styling**
- **Color Scheme**: AUM orange (#ff6b35) throughout
- **Typography**: Modern, readable fonts
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

## 🔒 Security Features

- **CORS Configuration**: Restricted to authorized origins
- **Environment Variables**: Secure API key management
- **Input Validation**: Pydantic models for request validation
- **Error Handling**: Comprehensive error responses
- **Privacy-First**: No personal data collection

## 📈 Performance

- **Bundle Size**: ~170KB gzipped React build
- **Response Time**: Sub-second AI responses
- **Vector Search**: Fast similarity search
- **Caching**: Optimized static asset caching
- **Mobile**: Touch-optimized interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Auburn University at Montgomery** - For providing the knowledge base
- **Google** - For the Gemini AI model
- **Open Source Community** - For the amazing tools and libraries
- **React Team** - For the incredible frontend framework
- **FastAPI Team** - For the high-performance backend framework

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/SANJAYBAIRI8686/Aum-Rag-Project/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=SANJAYBAIRI8686/Aum-Rag-Project&type=Date)](https://star-history.com/#SANJAYBAIRI8686/Aum-Rag-Project&Date)

---

<div align="center">

**Built with ❤️ for Auburn University at Montgomery**

[🌐 Live Demo](https://your-netlify-url.netlify.app) • [📚 Documentation](PROJECT_DESCRIPTION.md) • [🐛 Report Bug](https://github.com/SANJAYBAIRI8686/Aum-Rag-Project/issues) • [💡 Request Feature](https://github.com/SANJAYBAIRI8686/Aum-Rag-Project/issues)

</div>
