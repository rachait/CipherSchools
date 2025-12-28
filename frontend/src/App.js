import React, { useState, useEffect } from 'react';
import './styles/main.scss';
import AssignmentList from './components/AssignmentList';
import SQLEditor from './components/SQLEditor';
import ResultsPanel from './components/ResultsPanel';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const initialAssignments = [
  { 
    id: 1, 
    title: 'Basic SELECT Queries', 
    description: 'Learn to retrieve data from tables using SELECT statements',
    schema: 'CREATE TABLE users (id INT, name VARCHAR(50), email VARCHAR(100));',
    question: 'Write a query to select all users from the users table.'
  },
  { 
    id: 2, 
    title: 'Filtering with WHERE', 
    description: 'Filter data using WHERE clauses and conditions',
    schema: 'CREATE TABLE products (id INT, name VARCHAR(50), price DECIMAL(10,2), category VARCHAR(30));',
    question: 'Find all products with price greater than 100.'
  },
  { 
    id: 3, 
    title: 'JOIN Operations', 
    description: 'Combine data from multiple tables using JOINs',
    schema: 'CREATE TABLE orders (id INT, user_id INT, total DECIMAL(10,2)); CREATE TABLE users (id INT, name VARCHAR(50));',
    question: 'Join orders and users tables to show order details with customer names.'
  },
];

function App() {
  const [assignments] = useState(initialAssignments);
  const [selectedId, setSelectedId] = useState(assignments[0].id);
  const [sql, setSQL] = useState('');
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [queryHistory, setQueryHistory] = useState([]);

  const selectedAssignment = assignments.find(a => a.id === selectedId);

  useEffect(() => {
    // Reset SQL and results when assignment changes
    setSQL('');
    setResult(null);
    setHint('');
    setError(null);
  }, [selectedId]);

  const handleSelect = id => setSelectedId(id);

  const handleRun = async () => {
    if (!sql.trim()) {
      setError('Please enter a SQL query');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);
    setHint('');

    try {
      // Execute SQL query
      const executeResponse = await fetch(`${API_BASE_URL}/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: sql })
      });

      if (!executeResponse.ok) {
        throw new Error('Failed to execute query');
      }

      const executeData = await executeResponse.json();
      setResult(executeData.data);

      // Get hint from LLM
      if (selectedAssignment) {
        try {
          const hintResponse = await fetch(`${API_BASE_URL}/api/hint`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              question: selectedAssignment.question,
              userQuery: sql,
              schema: selectedAssignment.schema
            })
          });

          if (hintResponse.ok) {
            const hintData = await hintResponse.json();
            setHint(hintData.hint);
          }
        } catch (hintError) {
          console.error('Hint generation failed:', hintError);
          // Don't fail the whole operation if hint fails
        }
      }

      // Add to query history
      setQueryHistory(prev => [{ query: sql, timestamp: new Date() }, ...prev].slice(0, 10));
    } catch (err) {
      setError(err.message || 'An error occurred while executing the query');
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setSQL('');
    setResult(null);
    setHint('');
    setError(null);
  };

  const handleLoadHistory = (query) => {
    setSQL(query);
  };

  return (
    <div className="csss-app">
      <AssignmentList
        assignments={assignments}
        selectedId={selectedId}
        onSelect={handleSelect}
        selectedAssignment={selectedAssignment}
      />
      <main className="csss-main">
        <div className="csss-header">
          <h1 className="csss-header__title">CipherSQL Studio</h1>
          <p className="csss-header__subtitle">Practice SQL queries with intelligent hints</p>
        </div>
        <SQLEditor 
          value={sql} 
          onChange={setSQL} 
          onRun={handleRun}
          onClear={handleClear}
          loading={loading}
          assignment={selectedAssignment}
        />
        <ResultsPanel 
          result={result} 
          hint={hint}
          error={error}
          queryHistory={queryHistory}
          onLoadHistory={handleLoadHistory}
        />
      </main>
    </div>
  );
}

export default App;
