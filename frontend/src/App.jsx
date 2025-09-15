import React, { useState } from 'react';
import JournalList from './pages/JournalList';
import EntryEditor from './pages/EntryEditor';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(false);

  const handleSave = () => {
    setRefresh(r => !r);
  };

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h1>Mini Journal</h1>
      <EntryEditor onSave={handleSave} />
      {/* Pass refresh as key to re-mount JournalList on save */}
      <JournalList key={refresh} />
    </div>
  );
}

export default App;
