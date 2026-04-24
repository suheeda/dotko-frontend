import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Shield, LayoutDashboard, LogOut, LogIn } from 'lucide-react';
import { logOut } from '../firebase';

function isLoggedIn() {
  try {
    return !!JSON.parse(localStorage.getItem('user'));
  } catch {
    return false;
  }
}

export default function Navbar() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const isLanding = location.pathname === '/';
  const loggedIn  = isLoggedIn();

  async function handleLogout() {
    await logOut();
    navigate('/login', { replace: true });
  }

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <Link to={loggedIn ? '/dashboard' : '/'} className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 bg-brand-800 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-brand-700 transition-colors">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-slate-900 tracking-tight">
              Trust<span className="text-brand-800">IQ</span>
            </span>
            <span className="hidden sm:inline-block text-xs text-slate-400 font-mono ml-1">
              B2B Trust Intelligence
            </span>
          </Link>

          <div className="flex items-center gap-1">
            {loggedIn && !isLanding && (
              <Link
                to="/dashboard"
                className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-brand-800 px-3 py-1.5 rounded-lg hover:bg-brand-50 transition-all"
              >
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Link>
            )}

            {loggedIn ? (
              <button
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50 transition-all"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 bg-brand-800 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
              >
                <LogIn className="w-3.5 h-3.5" />
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}