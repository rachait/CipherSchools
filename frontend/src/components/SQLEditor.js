import React from 'react';

const SQLEditor = ({ value, onChange, onRun, onClear, loading, assignment }) => (
  <section className="csss-editor-panel">
    <div className="csss-editor-panel__header">
      <div>
        <h2 className="csss-editor-panel__title">💻 SQL Editor</h2>
        {assignment && (
          <p className="csss-editor-panel__subtitle">{assignment.title}</p>
        )}
      </div>
      <div className="csss-editor-panel__actions">
        <button 
          className="btn btn--secondary csss-editor-panel__clear-btn" 
          onClick={onClear}
          disabled={loading || !value}
        >
          Clear
        </button>
        <button 
          className="btn csss-editor-panel__run-btn" 
          onClick={onRun}
          disabled={loading || !value.trim()}
        >
          {loading ? (
            <>
              <span className="csss-spinner"></span>
              Running...
            </>
          ) : (
            <>
              ▶ Run Query
            </>
          )}
        </button>
      </div>
    </div>
    <div className="csss-editor-panel__editor-wrapper">
      <textarea
        className="csss-editor-panel__editor"
        placeholder={assignment ? `-- ${assignment.question}\n\nWrite your SQL query here...` : 'Write your SQL query here...'}
        rows={12}
        value={value}
        onChange={e => onChange(e.target.value)}
        disabled={loading}
      />
      <div className="csss-editor-panel__editor-info">
        <span className="csss-editor-panel__line-count">
          {value.split('\n').length} lines
        </span>
        <span className="csss-editor-panel__char-count">
          {value.length} characters
        </span>
      </div>
    </div>
  </section>
);

export default SQLEditor;
