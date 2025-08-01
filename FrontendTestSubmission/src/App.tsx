import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3000') // Backend URL
      .then(response => {
        setMessage(response.data.message || 'Backend connected!');
      })
      .catch(error => {
        console.error('Backend not reachable:', error);
        setMessage('Failed to connect to backend.');
      });
  }, []);

  return (
    <div className="App">
      <h1>Afford Medical App</h1>
      <p>{message}</p>
    </div>
  );
}

export default App;
