const express = require('express');
const app = express();
const hintRouter = require('./routes/hint');
require('dotenv').config();

// Enable CORS for frontend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

app.use(express.json());

// API route for LLM hint
app.use('/api', hintRouter);

// SQL execution endpoint (mock for now - can be connected to actual DB)
app.post('/api/execute', async (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: 'SQL query is required.' });
  }

  try {
    // Mock execution - replace with actual database connection
    // For now, return a sample result
    const mockResult = {
      columns: ['id', 'name', 'email'],
      rows: [
        [1, 'John Doe', 'john@example.com'],
        [2, 'Jane Smith', 'jane@example.com'],
        [3, 'Bob Johnson', 'bob@example.com']
      ],
      rowCount: 3,
      executionTime: '0.023s'
    };
    
    res.json({ success: true, data: mockResult });
  } catch (error) {
    res.status(500).json({ error: error.message || 'SQL execution error.' });
  }
});

// Health check
app.get('/', (req, res) => {
  res.send('CipherSQLStudio Backend API');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
