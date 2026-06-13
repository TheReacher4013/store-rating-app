import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const roleLabels = {
  system_admin: 'Admin',
  normal_user: 'User',
  store_owner: 'Store Owner'
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
      <Link to="/" className="text-xl font-bold tracking-tight text-indigo-400">
        StoreRate
      </Link>
      {user && (
        <div className="flex items-center gap-6">
          <span className="text-sm text-slate-400">
            {user.name} ·{' '}
            <span className="text-indigo-400 font-medium">{roleLabels[user.role]}</span>
          </span>
          <button
            onClick={handleLogout}
            className="text-sm bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-md transition-colors"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
