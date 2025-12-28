# CipherSQLStudio

CipherSQLStudio is a browser-based SQL learning platform for practicing SQL queries against assignments with real-time execution and intelligent hints.

## 🚀 Features

- **Modern Dashboard**: Beautiful, responsive UI with gradient designs
- **SQL Editor**: Write and execute SQL queries with syntax highlighting
- **Intelligent Hints**: Get AI-powered hints to guide your learning
- **Query History**: Track your previous queries and reload them easily
- **Assignment System**: Practice with structured SQL assignments
- **Real-time Results**: See query results in a formatted table

## 📁 Project Structure

```
├── frontend/          # React.js frontend application
│   ├── src/          # Source code
│   ├── public/       # Static files
│   └── package.json  # Frontend dependencies
├── backend/          # Node.js/Express backend
│   ├── routes/       # API routes
│   ├── app.js        # Main server file
│   └── package.json  # Backend dependencies
└── README.md         # This file
```

## 🛠️ Technology Stack

- **Frontend:** React.js, SCSS, Monaco Editor
- **Backend:** Node.js, Express.js
- **AI Integration:** OpenAI API for intelligent hints
- **Database:** PostgreSQL, MongoDB (configurable)

## 📦 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenAI API key (for hints feature)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/rachait/CipherSchools.git
   cd CipherSchools
   ```

2. **Setup Backend**
   ```bash
   cd backend
   npm install
   ```
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   OPENAI_API_KEY=your_openai_api_key_here
   ```

3. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
   ```bash
   cd frontend
   npm start
   ```
   Frontend will run on `http://localhost:3000` and open automatically in your browser

## 🎯 Usage

1. Select an assignment from the sidebar
2. Write your SQL query in the editor
3. Click "Run Query" to execute
4. View results in the Results tab
5. Get hints in the Hint tab if you need help
6. Check your query history in the History tab

## 🔧 API Endpoints

- `POST /api/execute` - Execute SQL queries
- `POST /api/hint` - Get AI-powered hints

## 📝 License

This project is part of the CipherSchools assignment.

## 🤝 Contributing

This is an assignment project. Contributions are welcome for learning purposes.

---

**Note:** Make sure to set up your environment variables before running the application.
