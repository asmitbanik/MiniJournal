import React, { useState } from 'react';
import axios from 'axios';


const EntryEditor = ({ onSave }) => {
  const [content, setContent] = useState('');

  const handleSave = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('/entries', { date: new Date(), content }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setContent('');
      if (onSave) onSave();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write your journal entry..."
        rows={5}
        style={{ width: '100%' }}
      />
      <button onClick={handleSave}>Save Entry</button>
    </div>
  );
};

export default EntryEditor;
