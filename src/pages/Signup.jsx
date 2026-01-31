import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Signup({ onSwitch }) {
  const { signup } = useAuth();
  const [form, setForm] = useState({ name:'', email:'', password:'', confirm:'' });
  const [error, setError] = useState(null);

  const submit = async e => {
    e.preventDefault();
    setError(null);
    if (!form.name || !form.email || !form.password) return setError('Please fill all fields');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    try {
      await signup({ name: form.name, email: form.email, password: form.password });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="auth-card">
      <h2>Create account</h2>
      <form onSubmit={submit}>
        <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" />
        <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" />
        <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="Password" />
        <input type="password" value={form.confirm} onChange={e=>setForm({...form, confirm:e.target.value})} placeholder="Confirm password" />
        {error && <p className="error">{error}</p>}
        <div className="form-actions">
          <button type="submit" className="action-btn">Sign up</button>
          <button type="button" className="action-btn" onClick={()=>onSwitch('login')}>Sign in</button>
        </div>
      </form>
    </div>
  );
}
