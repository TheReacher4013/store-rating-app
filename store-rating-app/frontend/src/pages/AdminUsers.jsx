import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import SortableTable from '../components/SortableTable';
import StarRating from '../components/StarRating';

const roleLabels = { system_admin: 'Admin', normal_user: 'User', store_owner: 'Store Owner' };
const roleColors = {
  system_admin: 'bg-purple-900/50 text-purple-300',
  normal_user: 'bg-blue-900/50 text-blue-300',
  store_owner: 'bg-emerald-900/50 text-emerald-300'
};

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', address: '', role: 'normal_user' });
  const [formMsg, setFormMsg] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filters.name) params.name = filters.name;
      if (filters.email) params.email = filters.email;
      if (filters.address) params.address = filters.address;
      if (filters.role) params.role = filters.role;
      const res = await api.get('/admin/users', { params });
      setUsers(res.data);
    } catch {
      //
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setFormMsg('');
    try {
      await api.post('/admin/users', form);
      setFormMsg('User created successfully!');
      setForm({ name: '', email: '', password: '', address: '', role: 'normal_user' });
      fetchUsers();
    } catch (err) {
      setFormMsg(err.response?.data?.message || 'Error creating user');
    }
  };

  const handleViewUser = async (id) => {
    try {
      const res = await api.get(`/admin/users/${id}`);
      setSelectedUser(res.data);
    } catch {
      //
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'address', label: 'Address' },
    {
      key: 'role', label: 'Role',
      render: (row) => (
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${roleColors[row.role]}`}>
          {roleLabels[row.role]}
        </span>
      )
    },
    {
      key: 'avg_rating', label: 'Avg Rating (Store Owner)',
      render: (row) => row.role === 'store_owner' && row.avg_rating
        ? <StarRating value={Math.round(row.avg_rating)} readonly size="sm" />
        : '—'
    },
    {
      key: 'actions', label: '', sortable: false,
      render: (row) => (
        <button
          onClick={() => handleViewUser(row.id)}
          className="text-xs text-indigo-400 hover:text-indigo-300 underline"
        >
          Details
        </button>
      )
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <Link to="/admin/dashboard" className="text-slate-400 hover:text-white text-sm">← Dashboard</Link>
          <h1 className="text-2xl font-bold text-white">Users</h1>
        </div>
        <button
          onClick={() => setShowAdd(!showAdd)}
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm px-4 py-2 rounded-lg transition-colors"
        >
          {showAdd ? 'Cancel' : '+ Add User'}
        </button>
      </div>

      {showAdd && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold text-white mb-4">Add New User</h2>
          {formMsg && (
            <p className={`text-sm mb-4 ${formMsg.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
              {formMsg}
            </p>
          )}
          <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-slate-400 mb-1">Name (20–60 chars)</label>
              <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                minLength={20} maxLength={60} required
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                required className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })}
                required className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            </div>
            <div>
              <label className="block text-xs text-slate-400 mb-1">Role</label>
              <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
                <option value="normal_user">Normal User</option>
                <option value="store_owner">Store Owner</option>
                <option value="system_admin">System Admin</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs text-slate-400 mb-1">Address (max 400 chars)</label>
              <textarea value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                maxLength={400} required rows={2}
                className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none" />
            </div>
            <div className="sm:col-span-2">
              <button type="submit"
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg text-sm transition-colors">
                Create User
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
        <select value={filters.role} onChange={(e) => setFilters({ ...filters, role: e.target.value })}
          className="bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
          <option value="">All Roles</option>
          <option value="normal_user">Normal User</option>
          <option value="store_owner">Store Owner</option>
          <option value="system_admin">System Admin</option>
        </select>
        <button onClick={fetchUsers}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm transition-colors">
          Filter
        </button>
      </div>

      {loading ? <p className="text-slate-500">Loading...</p> : <SortableTable columns={columns} data={users} />}

      {selectedUser && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">User Details</h3>
            {[
              ['Name', selectedUser.name],
              ['Email', selectedUser.email],
              ['Address', selectedUser.address],
              ['Role', roleLabels[selectedUser.role]],
              selectedUser.role === 'store_owner' ? ['Avg Store Rating', selectedUser.avg_rating ? Number(selectedUser.avg_rating).toFixed(2) : 'N/A'] : null
            ].filter(Boolean).map(([k, v]) => (
              <div key={k} className="mb-3">
                <p className="text-xs text-slate-400">{k}</p>
                <p className="text-white text-sm">{v}</p>
              </div>
            ))}
            <button onClick={() => setSelectedUser(null)}
              className="mt-4 w-full bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg text-sm transition-colors">
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
