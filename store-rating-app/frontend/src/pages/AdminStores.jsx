import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import SortableTable from '../components/SortableTable';
import StarRating from '../components/StarRating';

export default function AdminStores() {
  const [stores, setStores] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '' });
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', address: '', owner_id: '' });
  const [formMsg, setFormMsg] = useState('');

  const fetchStores = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.name) params.name = filters.name;
      if (filters.email) params.email = filters.email;
      if (filters.address) params.address = filters.address;
      const res = await api.get('/admin/stores', { params });
      setStores(res.data);
    } catch {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchStores(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setFormMsg('');
    try {
      await api.post('/admin/stores', form);
      setFormMsg('Store created successfully!');
      setForm({ name: '', email: '', address: '', owner_id: '' });
      fetchStores();
    } catch (err) {
      setFormMsg(err.response?.data?.message || 'Error creating store');
    }
  };

  const columns = [
    { key: 'name', label: 'Store Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address' },
    {
      key: 'avg_rating', label: 'Rating',
      render: (row) => (
        <div className="flex items-center gap-2">
          <StarRating value={Math.round(row.avg_rating)} readonly size="sm" />
          <span className="text-slate-400 text-xs">({Number(row.avg_rating).toFixed(1)})</span>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link to="/admin/dashboard" className="text-slate-400 hover:text-white text-sm">← Dashboard</Link>
          <h1 className="text-2xl font-bold text-white">Stores</h1>
        </div>
        <button onClick={() => setShowAdd(!showAdd)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors">
          {showAdd ? 'Cancel' : '+ Add Store'}
        </button>
      </div>

      {showAdd && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Add New Store</h2>
          {formMsg && (
            <p className={`text-sm mb-4 ${formMsg.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
              {formMsg}
            </p>
          )}
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Store Name</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                required className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Owner ID (optional)</label>
              <input type="number" value={form.owner_id} onChange={(e) => setForm({ ...form, owner_id: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Address</label>
              <input type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                required className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg text-sm transition-colors">
                Create Store
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex flex-wrap gap-3 mb-6">
        {['name', 'email', 'address'].map((f) => (
          <input key={f} type="text" placeholder={`Filter by ${f}...`}
            value={filters[f]} onChange={(e) => setFilters({ ...filters, [f]: e.target.value })}
            className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-500 w-44" />
        ))}
        <button onClick={fetchStores}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
          Filter
        </button>
      </div>

      {loading ? <p className="text-slate-500">Loading...</p> : <SortableTable columns={columns} data={stores} />}
    </div>
  );
}
