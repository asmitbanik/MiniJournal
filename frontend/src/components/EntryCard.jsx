import React from 'react';

const EntryCard = ({ entry, onEdit, onDelete }) => (
  <div style={{ border: '1px solid #ccc', margin: '10px 0', padding: '10px' }}>
    <div><strong>Date:</strong> {new Date(entry.date).toLocaleDateString()}</div>
    <div><strong>Content:</strong> {entry.content}</div>
    <button onClick={() => onEdit && onEdit(entry)}>Edit</button>
    <button onClick={() => onDelete && onDelete(entry._id)}>Delete</button>
  </div>
);

export default EntryCard;
