import React, { useState, useEffect } from 'react';

export default function InventoryForm({ onSubmit, initial = null, onCancel }) {
  const [item, setItem] = useState({
    name: '',
    sku: '',
    qty: 1,
    location: '',
    notes: ''
  });

  useEffect(() => {
    if (initial) setItem(initial);
  }, [initial]);

  const submit = (e) => {
    e.preventDefault();
    if (!item.name.trim()) return;
    onSubmit({ ...item, qty: Number(item.qty) });
    setItem({ name: '', sku: '', qty: 1, location: '', notes: '' });
  };

  return (
    <form onSubmit={submit} className="inventory-form">
      <input value={item.name} onChange={e => setItem({...item, name:e.target.value})} placeholder="Name" />
      <input value={item.sku} onChange={e => setItem({...item, sku:e.target.value})} placeholder="SKU" />
      <input type="number" min="0" value={item.qty} onChange={e => setItem({...item, qty:e.target.value})} />
      <input value={item.location} onChange={e => setItem({...item, location:e.target.value})} placeholder="Location" />
      <input value={item.notes} onChange={e => setItem({...item, notes:e.target.value})} placeholder="Notes" />
      <div className="form-actions">
        <button type="submit" className="action-btn">{initial ? 'Save' : 'Add'}</button>
        {initial && <button type="button" onClick={onCancel} className="action-btn">Cancel</button>}
      </div>
    </form>
  );
}