import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, LogIn } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState('');

  function handleLogin(e) {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter email and password.');
      return;
    }
    // Mark user as logged in and reset free search count
    localStorage.setItem('tiq_user',         JSON.stringify({ email }));
    localStorage.setItem('tiq_search_count', '0');
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm bg-white rounded-2xl border border-slate-200 shadow-card p-8">
        {/* Logo */}
        <div className="flex items-center gap-2.5 mb-8">
          <div className="w-8 h-8 bg-brand-800 rounded-lg flex items-center justify-center shadow-sm">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-slate-900 tracking-tight">
            Trust<span className="text-brand-800">IQ</span>
          </span>
        </div>

        <h1 className="text-xl font-bold text-slate-900 mb-1">Sign in to continue</h1>
        <p className="text-sm text-slate-500 mb-6">
          You've used your free search. Sign in for unlimited access.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); setError(''); }}
              placeholder="you@company.com"
              className="w-full h-10 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setError(''); }}
              placeholder="••••••••"
              className="w-full h-10 px-3 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600">{error}</p>
          )}

          <button
            type="submit"
            className="w-full h-10 bg-brand-800 hover:bg-brand-700 text-white font-medium rounded-lg text-sm flex items-center justify-center gap-2 transition-colors"
          >
            <LogIn className="w-4 h-4" /> Sign In
          </button>
        </form>

        <p className="text-xs text-slate-400 text-center mt-6">
          <Link to="/" className="hover:text-brand-800 transition-colors">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}