import React from 'react';

const AssignmentList = ({ assignments, selectedId, onSelect, selectedAssignment }) => (
  <aside className="csss-sidebar">
    <div className="csss-sidebar__header">
      <h2 className="csss-sidebar__title">📚 Assignments</h2>
      <div className="csss-sidebar__badge">{assignments.length}</div>
    </div>
    <ul className="csss-sidebar__list">
      {assignments.map(a => (
        <li
          key={a.id}
          className={
            'csss-sidebar__item' + (a.id === selectedId ? ' csss-sidebar__item--active' : '')
          }
          onClick={() => onSelect(a.id)}
        >
          <div className="csss-sidebar__item-title">{a.title}</div>
          {a.description && (
            <div className="csss-sidebar__item-desc">{a.description}</div>
          )}
        </li>
      ))}
    </ul>
    {selectedAssignment && (
      <div className="csss-sidebar__details">
        <h3 className="csss-sidebar__details-title">Current Assignment</h3>
        <div className="csss-sidebar__details-question">
          <strong>Task:</strong> {selectedAssignment.question}
        </div>
      </div>
    )}
  </aside>
);

export default AssignmentList;
