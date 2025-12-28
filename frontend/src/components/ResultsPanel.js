import React, { useState } from 'react';

const ResultsPanel = ({ result, hint, error, queryHistory, onLoadHistory }) => {
  const [activeTab, setActiveTab] = useState('results');

  const renderTable = () => {
    if (!result || !result.columns || !result.rows) {
      return <div className="csss-results-panel__empty">No results to display</div>;
    }

    return (
      <div className="csss-results-panel__table-wrapper">
        <table className="csss-results-panel__table">
          <thead>
            <tr>
              {result.columns.map((col, idx) => (
                <th key={idx}>{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {result.rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="csss-results-panel__meta">
          <span className="csss-results-panel__row-count">
            {result.rowCount} row{result.rowCount !== 1 ? 's' : ''}
          </span>
          {result.executionTime && (
            <span className="csss-results-panel__exec-time">
              ⏱ {result.executionTime}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <section className="csss-results-panel">
      <div className="csss-results-panel__tabs">
        <button
          className={`csss-results-panel__tab ${activeTab === 'results' ? 'csss-results-panel__tab--active' : ''}`}
          onClick={() => setActiveTab('results')}
        >
          📊 Results
          {result && <span className="csss-results-panel__tab-badge">●</span>}
        </button>
        <button
          className={`csss-results-panel__tab ${activeTab === 'hint' ? 'csss-results-panel__tab--active' : ''}`}
          onClick={() => setActiveTab('hint')}
        >
          💡 Hint
          {hint && <span className="csss-results-panel__tab-badge">●</span>}
        </button>
        {queryHistory.length > 0 && (
          <button
            className={`csss-results-panel__tab ${activeTab === 'history' ? 'csss-results-panel__tab--active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            📜 History
            <span className="csss-results-panel__tab-badge">{queryHistory.length}</span>
          </button>
        )}
      </div>

      <div className="csss-results-panel__content">
        {error && (
          <div className="csss-results-panel__error">
            <strong>❌ Error:</strong> {error}
          </div>
        )}

        {activeTab === 'results' && (
          <div className="csss-results-panel__results">
            {error ? (
              <div className="csss-results-panel__empty">Query execution failed</div>
            ) : result ? (
              renderTable()
            ) : (
              <div className="csss-results-panel__empty">
                <p>No results yet. Write and run a SQL query to see results here.</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'hint' && (
          <div className="csss-results-panel__hints">
            {hint ? (
              <div className="csss-results-panel__hint-output">
                <div className="csss-results-panel__hint-icon">💡</div>
                <p>{hint}</p>
              </div>
            ) : (
              <div className="csss-results-panel__empty">
                <p>No hint available yet. Run a query to get intelligent hints!</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="csss-results-panel__history">
            {queryHistory.length > 0 ? (
              <ul className="csss-results-panel__history-list">
                {queryHistory.map((item, idx) => (
                  <li key={idx} className="csss-results-panel__history-item">
                    <div className="csss-results-panel__history-query">
                      <code>{item.query}</code>
                    </div>
                    <div className="csss-results-panel__history-meta">
                      <span>{item.timestamp.toLocaleTimeString()}</span>
                      <button
                        className="csss-results-panel__history-load-btn"
                        onClick={() => onLoadHistory(item.query)}
                      >
                        Load
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="csss-results-panel__empty">No query history yet</div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default ResultsPanel;
