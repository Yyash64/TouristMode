import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const testBackend = async () => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/health');
      const data = await res.json();
      setMessage(data.message);
    } catch (error) {
      setMessage('Backend not running yet');
    }
    setLoading(false);
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>🏆 TouristMode</h1>
      <h2>Codeforces Performance Analyzer</h2>
      <button onClick={testBackend} disabled={loading}>
        {loading ? 'Testing...' : 'Test Backend Connection'}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;