import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center text-center px-4">
      <div className="w-16 h-16 bg-brand-800 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
        <Shield className="w-8 h-8 text-white" />
      </div>
      <h1 className="text-6xl font-bold text-brand-800 mb-2">404</h1>
      <h2 className="text-xl font-semibold text-slate-800 mb-3">Page not found</h2>
      <p className="text-slate-500 text-sm max-w-sm mb-8 leading-relaxed">
        The page you're looking for doesn't exist or has been moved. Head back to the dashboard.
      </p>
      <Link
        to="/dashboard"
        className="flex items-center gap-2 bg-brand-800 hover:bg-brand-700 text-white font-medium px-5 py-2.5 rounded-xl transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </Link>
    </div>
  );
}
