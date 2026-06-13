import { useState, useEffect } from 'react';
import api from '../utils/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/admin/dashboard').then((r) => setStats(r.data)).catch(() => {});
  }, []);

  const cards = stats
    ? [
        { label: 'Total Users', value: stats.totalUsers, color: 'text-indigo-400' },
        { label: 'Total Stores', value: stats.totalStores, color: 'text-emerald-400' },
        { label: 'Total Ratings', value: stats.totalRatings, color: 'text-amber-400' },
      ]
    : [];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-white mb-8">Admin Dashboard</h1>

      {!stats ? (
        <p className="text-slate-500">Loading...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          {cards.map((c) => (
            <div key={c.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <p className="text-sm text-slate-400 mb-1">{c.label}</p>
              <p className={`text-4xl font-bold ${c.color}`}>{c.value}</p>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { href: '/admin/users', label: 'Manage Users', desc: 'View, add and filter all users' },
          { href: '/admin/stores', label: 'Manage Stores', desc: 'View and add stores' },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="bg-slate-900 border border-slate-800 hover:border-indigo-600 rounded-xl p-5 transition-colors group"
          >
            <p className="font-semibold text-white group-hover:text-indigo-400 transition-colors">{item.label}</p>
            <p className="text-sm text-slate-400 mt-1">{item.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
