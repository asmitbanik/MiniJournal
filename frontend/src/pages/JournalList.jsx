import React, { useEffect, useState } from 'react';
import axios from 'axios';
import EntryCard from '../components/EntryCard';

const JournalList = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    axios.get('/entries')
      .then(res => setEntries(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Journal Entries</h2>
      {entries.map(entry => (
        <EntryCard key={entry._id} entry={entry} />
      ))}
    </div>
  );
};

export default JournalList;
