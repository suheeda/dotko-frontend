import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, AlertCircle, Loader2 } from 'lucide-react';
import { isValidGST } from '../data/trustEngine';
import { businesses } from '../data/dummyData';

const FREE_SEARCH_LIMIT = 1;
const STORAGE_COUNT_KEY = 'tiq_search_count';
const STORAGE_USER_KEY  = 'tiq_user';

function isLoggedIn() {
  try {
    return !!JSON.parse(localStorage.getItem(STORAGE_USER_KEY));
  } catch {
    return false;
  }
}

function getSearchCount() {
  return parseInt(localStorage.getItem(STORAGE_COUNT_KEY) || '0', 10);
}

function incrementSearchCount() {
  const next = getSearchCount() + 1;
  localStorage.setItem(STORAGE_COUNT_KEY, String(next));
  return next;
}

export default function GSTSearchBar({ large = false, placeholder = 'Enter GST number…' }) {
  const [value,   setValue]   = useState('');
  const [error,   setError]   = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const gst = value.trim().toUpperCase();

    if (!gst) { setError('Please enter a GST number.'); return; }
    if (!isValidGST(gst)) { setError('Invalid GST format. Expected: 27AADCB2230M1ZP'); return; }
    if (!businesses[gst]) { setError('Business not found. Try: 27AADCB2230M1ZP'); return; }

    // Free search gate: logged-out users get FREE_SEARCH_LIMIT searches
    if (!isLoggedIn()) {
      const count = getSearchCount();
      if (count >= FREE_SEARCH_LIMIT) {
        // Limit reached — redirect to login
        navigate('/login');
        return;
      }
      // First free search — increment count then proceed
      incrementSearchCount();
    }

    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate(`/report/${gst}`);
    }, 600);
  }

  const inputBase = large
    ? 'text-base h-14 pl-5 pr-36 rounded-xl'
    : 'text-sm  h-11 pl-4  pr-28 rounded-lg';

  const btnBase = large
    ? 'h-10 px-5 text-sm right-2 top-2 rounded-lg'
    : 'h-7  px-4 text-xs right-2 top-2 rounded-md';

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={value}
          onChange={e => { setValue(e.target.value); setError(''); }}
          placeholder={placeholder}
          className={`
            w-full border font-mono tracking-wide
            bg-white border-slate-300 text-slate-900
            placeholder:text-slate-400 placeholder:font-sans placeholder:tracking-normal
            focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent
            transition-all ${inputBase}
          `}
        />
        <button
          type="submit"
          disabled={loading}
          className={`
            absolute flex items-center gap-1.5 bg-brand-800 hover:bg-brand-700
            text-white font-medium transition-colors disabled:opacity-60 ${btnBase}
          `}
        >
          {loading
            ? <Loader2 className="w-3.5 h-3.5 animate-spin" />
            : <Search className="w-3.5 h-3.5" />
          }
          {loading ? 'Searching' : 'Search'}
        </button>
      </form>

      {error && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
          {error}
        </p>
      )}

      <p className="mt-2 text-xs text-slate-400">
        Try: <button
          type="button"
          className="text-brand-700 hover:underline font-mono"
          onClick={() => { setValue('27AADCB2230M1ZP'); setError(''); }}
        >27AADCB2230M1ZP</button>
        {' '}·{' '}
        <button
          type="button"
          className="text-brand-700 hover:underline font-mono"
          onClick={() => { setValue('29ABCFM9634R1ZF'); setError(''); }}
        >29ABCFM9634R1ZF</button>
        {' '}·{' '}
        <button
          type="button"
          className="text-brand-700 hover:underline font-mono"
          onClick={() => { setValue('33AABCT3518Q1ZV'); setError(''); }}
        >33AABCT3518Q1ZV</button>
      </p>
    </div>
  );
}