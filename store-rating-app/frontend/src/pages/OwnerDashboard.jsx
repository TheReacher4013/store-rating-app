import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import SortableTable from '../components/SortableTable';
import StarRating from '../components/StarRating';

export default function OwnerDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/owner/dashboard')
      .then((r) => setData(r.data))
      .catch((e) => setError(e.response?.data?.message || 'Failed to load dashboard'))
      .finally(() => setLoading(false));
  }, []);

  const columns = [
    { key: 'name', label: 'User Name' },
    { key: 'email', label: 'Email' },
    {
      key: 'rating', label: 'Rating',
      render: (row) => <StarRating value={row.rating} readonly size="sm" />
    }
  ];

  if (loading) return <p className="text-slate-500 text-center py-16">Loading...</p>;
  if (error) return <p className="text-red-400 text-center py-16">{error}</p>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">
          {data.store.name} — Dashboard
        </h1>
        <Link to="/change-password" className="text-sm text-indigo-400 hover:text-indigo-300">
          Change Password
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-sm text-slate-400 mb-1">Average Rating</p>
          <div className="flex items-center gap-3 mt-2">
            <StarRating value={Math.round(data.avg_rating)} readonly />
            <span className="text-3xl font-bold text-amber-400">{data.avg_rating}</span>
          </div>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <p className="text-sm text-slate-400 mb-1">Total Ratings Received</p>
          <p className="text-4xl font-bold text-indigo-400">{data.raters.length}</p>
        </div>
      </div>

      <h2 className="text-lg font-semibold text-white mb-4">Users Who Rated Your Store</h2>
      <SortableTable columns={columns} data={data.raters} emptyMsg="No ratings yet" />
    </div>
  );
}
