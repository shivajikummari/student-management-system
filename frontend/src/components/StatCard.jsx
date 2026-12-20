import React from 'react';
export default function StatCard({ label, value, note, icon, tone }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div>
        <p className="stat-label">{label}</p>
        <p className="stat-value">{value ?? 0}</p>
        <p className="stat-note">{note}</p>
      </div>
    </article>
  );
}
