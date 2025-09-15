
import React, { useState } from 'react';
import JournalList from './pages/JournalList';
import EntryEditor from './pages/EntryEditor';
import Login from './pages/Login';
import Register from './pages/Register';
import './App.css';


function App() {
  const [refresh, setRefresh] = useState(false);
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [showRegister, setShowRegister] = useState(false);

  const handleLogin = (jwtToken) => {
    setToken(jwtToken);
    localStorage.setItem('token', jwtToken);
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('token');
  };

  const handleSave = () => {
    setRefresh(r => !r);
  };

  if (!token) {
    return (
      <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
        <h1>Mini Journal</h1>
        {showRegister ? <Register /> : <Login onLogin={handleLogin} />}
        <button onClick={() => setShowRegister(r => !r)}>
          {showRegister ? 'Go to Login' : 'Register'}
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 600, margin: '0 auto', padding: 20 }}>
      <h1>Mini Journal</h1>
      <button onClick={handleLogout} style={{ float: 'right' }}>Logout</button>
      <EntryEditor onSave={handleSave} />
      {/* Pass refresh as key to re-mount JournalList on save */}
      <JournalList key={refresh} />
    </div>
  );
}

export default App;
