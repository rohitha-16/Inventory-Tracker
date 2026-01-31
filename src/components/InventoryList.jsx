import React from 'react';

export default function InventoryList({ items, onEdit, onDelete, onAdjust }) {
  if (!items.length) return <p className="empty">No items yet.</p>;

  return (
    <table className="inventory-table">
      <thead>
        <tr>
          <th>Name</th><th>SKU</th><th>Qty</th><th>Location</th><th>Notes</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {items.map(it => (
          <tr key={it.id}>
            <td>{it.name}</td>
            <td>{it.sku}</td>
            <td>
              <button className="qty-btn" onClick={() => onAdjust(it.id, -1)} disabled={it.qty <= 0}>-</button>
              <span className="qty">{it.qty}</span>
              <button className="qty-btn" onClick={() => onAdjust(it.id, +1)}>+</button>
            </td>
            <td>{it.location}</td>
            <td>{it.notes}</td>
            <td>
              <button className="action-btn" onClick={() => onEdit(it)}>Edit</button>
              <button className="action-btn" onClick={() => onDelete(it.id)}>Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}