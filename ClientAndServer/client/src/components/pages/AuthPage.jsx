import React, { useState } from 'react';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const register = async () => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    });
    console.log(await res.json());
  };

  const login = async () => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    console.log(await res.json());
  };

  return (
    <div className="mt-3">
      <h2>Auth</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="form-control mb-2"/>
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} className="form-control mb-2"/>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} className="form-control mb-2"/>
      <button className="btn btn-primary me-2" onClick={register}>Register</button>
      <button className="btn btn-success" onClick={login}>Login</button>
    </div>
  );
}
