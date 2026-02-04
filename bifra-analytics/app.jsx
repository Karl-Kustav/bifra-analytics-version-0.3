import React, { useState } from 'react';

function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'demo@bifra.ai' && password === 'demo123') {
      setAuthenticated(true);
    }
  };

  if (!authenticated) {
    return (
      <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
        <h1>Bifra Analytics Beta</h1>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            style={{ display: 'block', width: '100%', padding: '10px', marginBottom: '10px' }}
          />
          <button type="submit" style={{ padding: '10px 20px' }}>Login</button>
        </form>
        <p>Demo: demo@bifra.ai / demo123</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '50px' }}>
      <h1>Welcome to Bifra Analytics! 🌉</h1>
      <p>Beta testing environment</p>
    </div>
  );
}

export default App;