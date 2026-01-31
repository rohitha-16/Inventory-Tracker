import React, { useState, useMemo } from 'react';
import InventoryForm from './components/InventoryForm';
import InventoryList from './components/InventoryList';
import { exportCSV, parseCSVFile } from './utils/csv';
import './App.css';

import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import UseLocalStorage from '../Hook/UseLocalStorage';

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2,7)}`;
}

export default function App() {
  const { user, logout } = useAuth();
  const [items, setItems] = UseLocalStorage('inventoryItems', []);
  const [editing, setEditing] = useState(null);
  const [q, setQ] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [authView, setAuthView] = useState('login');

  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    let res = items.filter(it =>
      !ql || [it.name, it.sku, it.location, it.notes].join(' ').toLowerCase().includes(ql)
    );
    res.sort((a,b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'qty') return b.qty - a.qty;
      return 0;
    });
    return res;
  }, [items, q, sortBy]);

  const addOrUpdate = (payload) => {
    if (payload.id) {
      setItems(items.map(i => i.id === payload.id ? {...i, ...payload} : i));
      setEditing(null);
    } else {
      setItems([{ id: makeId(), ...payload }, ...items]);
    }
  };

  const remove = (id) => setItems(items.filter(i => i.id !== id));

  const adjust = (id, delta) => {
    setItems(items.map(i => i.id === id ? {...i, qty: Math.max(0, i.qty + delta)} : i));
  };

  const handleFile = async (file) => {
    if (!file) return;
    const imported = await parseCSVFile(file);
    setItems(prev => [...imported, ...prev]);
  };

  if (!user) {
    return authView === 'login'
      ? <Login onSwitch={setAuthView} />
      : <Signup onSwitch={setAuthView} />;
  }

  return (
    <div className="app">
      <header style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h1>Inventory Tracker</h1>
        <div style={{display:'flex', gap:12, alignItems:'center'}}>
          <span style={{color:'var(--dark)'}}>Hi, {user.name}</span>
          <button className="action-btn" onClick={()=>logout()}>Logout</button>
        </div>
      </header>

      <section className="controls">
        <InventoryForm onSubmit={addOrUpdate} initial={editing} onCancel={() => setEditing(null)} />
        <div className="tools">
          <input placeholder="Search..." value={q} onChange={e=>setQ(e.target.value)} />
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)}>
            <option value="name">Sort: Name</option>
            <option value="qty">Sort: Qty (desc)</option>
          </select>
          <button onClick={() => exportCSV(items)}>Export CSV</button>
          <label className="import-btn">
            Import CSV
            <input type="file" accept=".csv" onChange={e=>handleFile(e.target.files[0])} style={{display:'none'}} />
          </label>
          <button onClick={() => { if (confirm('Clear all items?')) setItems([]) }}>Clear</button>
        </div>
      </section>

      <main>
        <InventoryList
          items={filtered}
          onEdit={(it)=>setEditing(it)}
          onDelete={remove}
          onAdjust={adjust}
        />
      </main>

      <footer className="footer">
        <small>Saved in localStorage • Simple inventory demo</small>
      </footer>
    </div>
  );
}