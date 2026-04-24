import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, CheckCircle2, Loader2 } from 'lucide-react';

const INITIAL = { buyer: '', amount: '', creditDays: '', actualDays: '', status: 'Paid' };

function isLoggedIn() {
  try { return !!JSON.parse(localStorage.getItem('user')); }
  catch { return false; }
}

export default function SubmitTradeModal({ gst, businessName, onClose, onSubmit }) {
  const [form,    setForm]    = useState(INITIAL);
  const [errors,  setErrors]  = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoggedIn()) {
      onClose();
      navigate('/login');
    }
  }, []);

  function validate() {
    const e = {};
    if (!form.buyer.trim())                              e.buyer      = 'Buyer name is required';
    if (!form.amount || Number(form.amount) <= 0)        e.amount     = 'Valid amount required';
    if (!form.creditDays || Number(form.creditDays) < 1) e.creditDays = 'Credit days required';
    if (!form.actualDays || Number(form.actualDays) < 0) e.actualDays = 'Actual days required';
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(err => ({ ...err, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!isLoggedIn()) {
      onClose();
      navigate('/login');
      return;
    }

    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const newTrade = {
      id:         `t_${Date.now()}`,
      buyer:      form.buyer.trim(),
      amount:     Number(form.amount),
      creditDays: Number(form.creditDays),
      actualDays: Number(form.actualDays),
      status:     form.status,
    };

    setLoading(false);
    setSuccess(true);
    setTimeout(() => {
      onSubmit(newTrade);
      onClose();
    }, 1200);
  }

  function field(name, label, type = 'text', placeholder = '') {
    return (
      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
        <input
          name={name}
          type={type}
          value={form[name]}
          onChange={handleChange}
          placeholder={placeholder}
          className={`w-full border rounded-lg px-3 py-2 text-sm bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent transition-all ${errors[name] ? 'border-red-400' : 'border-slate-300'}`}
        />
        {errors[name] && <p className="text-xs text-red-500 mt-1">{errors[name]}</p>}
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md fade-in">

        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="font-semibold text-slate-900">Submit Trade Record</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-mono">{gst} · {businessName}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
          {success ? (
            <div className="flex flex-col items-center py-6 text-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mb-3" />
              <p className="font-semibold text-slate-800">Trade submitted!</p>
              <p className="text-sm text-slate-500 mt-1">Score updated in real-time.</p>
            </div>
          ) : (
            <>
              {field('buyer',      'Buyer / Party Name',  'text',   'e.g. Tata Steel Ltd')}
              {field('amount',     'Trade Amount (₹)',    'number', 'e.g. 500000')}
              <div className="grid grid-cols-2 gap-3">
                {field('creditDays', 'Credit Days',       'number', 'e.g. 30')}
                {field('actualDays', 'Actual Days Taken', 'number', 'e.g. 45')}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-800 focus:border-transparent"
                >
                  <option>Paid</option>
                  <option>Delayed</option>
                  <option>Unpaid</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-800 hover:bg-brand-700 text-white font-medium py-2.5 rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading ? 'Saving…' : 'Submit Trade'}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}