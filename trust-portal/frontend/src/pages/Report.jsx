import React, { useState, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft, MapPin, Calendar, Briefcase, Hash,
  Plus, Download, Share2, Building2, AlertTriangle,
  TrendingUp, TrendingDown, Minus,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import ScoreRing from '../components/ScoreRing';
import TradeTable from '../components/TradeTable';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import SubmitTradeModal from '../components/SubmitTradeModal';
import { businesses, trades as allTrades } from '../data/dummyData';
import { calculateTrustScore, getRiskLevel, formatCurrency, formatDate } from '../data/trustEngine';

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-slate-100 last:border-0">
      <Icon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-medium">{label}</p>
        <p className="text-sm text-slate-800 mt-0.5 font-medium break-words">{value}</p>
      </div>
    </div>
  );
}

export default function Report() {
  const { gst }   = useParams();
  const navigate  = useNavigate();
  const business  = businesses[gst?.toUpperCase()];

  const [localTrades, setLocalTrades] = useState(allTrades[gst?.toUpperCase()] || []);
  const [showModal,   setShowModal]   = useState(false);

  const score = useMemo(() => calculateTrustScore(localTrades), [localTrades]);
  const risk  = getRiskLevel(score);

  // Trade breakdown stats
  const paidCount    = localTrades.filter(t => t.status === 'Paid').length;
  const delayedCount = localTrades.filter(t => t.status === 'Delayed').length;
  const unpaidCount  = localTrades.filter(t => t.status === 'Unpaid').length;
  const totalVolume  = localTrades.reduce((a, t) => a + t.amount, 0);

  function handleNewTrade(trade) {
    setLocalTrades(prev => [...prev, trade]);
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 text-center px-4">
          <AlertTriangle className="w-12 h-12 text-amber-400 mb-4" />
          <h2 className="text-xl font-bold text-slate-800 mb-2">Business not found</h2>
          <p className="text-slate-500 text-sm mb-6">No record found for GSTIN: <span className="font-mono">{gst}</span></p>
          <Link to="/dashboard" className="bg-brand-800 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors">
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Score deduction breakdown for display
  const deductions = [];
  if (unpaidCount)  deductions.push({ label: `${unpaidCount} Unpaid trade(s)`,  delta: -(unpaidCount  * 20) });
  if (delayedCount) deductions.push({ label: `${delayedCount} Delayed trade(s)`, delta: -(delayedCount * 10) });
  const lateButPaid = localTrades.filter(t => t.status === 'Paid' && t.actualDays > t.creditDays).length;
  if (lateButPaid)  deductions.push({ label: `${lateButPaid} Paid-late trade(s)`, delta: -(lateButPaid * 5) });

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">

        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-6">
          <button onClick={() => navigate('/dashboard')} className="flex items-center gap-1.5 hover:text-brand-800 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Dashboard
          </button>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate">{business.name}</span>
        </div>

        {/* Top bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{business.name}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="text-xs font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">{business.gst}</span>
              <Badge label={risk} size="lg" />
              <span className="text-xs text-slate-400">Report generated {new Date().toLocaleDateString('en-IN')}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center gap-1.5 bg-brand-800 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
            >
              <Plus className="w-4 h-4" /> Submit Trade
            </button>
            <button className="flex items-center gap-1.5 border border-slate-300 text-slate-600 hover:bg-slate-100 text-sm px-3 py-2 rounded-lg transition-colors">
              <Download className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-1.5 border border-slate-300 text-slate-600 hover:bg-slate-100 text-sm px-3 py-2 rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid lg:grid-cols-3 gap-6">

          {/* Left column */}
          <div className="lg:col-span-1 space-y-6">

            {/* Score Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 flex flex-col items-center">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-5">Trust Score</p>
              <ScoreRing score={score} />

              {/* Score breakdown */}
              {localTrades.length > 0 && (
                <div className="w-full mt-6 pt-5 border-t border-slate-100">
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">Score Breakdown</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-slate-600">Base score</span>
                      <span className="font-mono font-semibold text-slate-800">100</span>
                    </div>
                    {deductions.map((d, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <span className="text-slate-500 text-xs">{d.label}</span>
                        <span className="font-mono font-semibold text-red-500">{d.delta}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between text-sm font-bold border-t border-slate-100 pt-2 mt-1">
                      <span className="text-slate-800">Final Score</span>
                      <span className="font-mono text-brand-800">{score}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Business Info */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="w-4 h-4 text-slate-500" />
                <p className="text-sm font-semibold text-slate-800">Business Details</p>
              </div>
              <InfoRow icon={Hash}       label="GSTIN"            value={business.gst} />
              <InfoRow icon={Hash}       label="PAN"              value={business.pan} />
              <InfoRow icon={Briefcase}  label="Entity Type"      value={business.type} />
              <InfoRow icon={Briefcase}  label="Industry"         value={business.industry} />
              <InfoRow icon={MapPin}     label="City / State"     value={`${business.city}, ${business.state}`} />
              <InfoRow icon={MapPin}     label="Registered Address" value={business.registeredAddress} />
              <InfoRow icon={Calendar}   label="Incorporated"     value={formatDate(business.incorporated)} />
            </div>
          </div>

          {/* Right column */}
          <div className="lg:col-span-2 space-y-6">

            {/* Trade Summary Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <StatCard icon={TrendingUp}   label="Total Trades"   value={localTrades.length} sub="All time" />
              <StatCard icon={TrendingUp}   label="Trade Volume"   value={totalVolume > 0 ? `₹${(totalVolume/100000).toFixed(1)}L` : '—'} sub="INR" />
              <StatCard icon={Minus}        label="On Time / Paid" value={paidCount}    sub={`${localTrades.length ? Math.round(paidCount/localTrades.length*100) : 0}% rate`} />
              <StatCard icon={TrendingDown} label="Unpaid"         value={unpaidCount}  sub="Outstanding" />
            </div>

            {/* Payment Health Bar */}
            {localTrades.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6">
                <p className="text-sm font-semibold text-slate-800 mb-4">Payment Health</p>
                <div className="flex h-3 rounded-full overflow-hidden gap-0.5">
                  {paidCount > 0 && (
                    <div
                      className="bg-emerald-500 rounded-l-full transition-all"
                      style={{ width: `${(paidCount / localTrades.length) * 100}%` }}
                    />
                  )}
                  {delayedCount > 0 && (
                    <div
                      className="bg-amber-400 transition-all"
                      style={{ width: `${(delayedCount / localTrades.length) * 100}%` }}
                    />
                  )}
                  {unpaidCount > 0 && (
                    <div
                      className="bg-red-500 rounded-r-full transition-all"
                      style={{ width: `${(unpaidCount / localTrades.length) * 100}%` }}
                    />
                  )}
                </div>
                <div className="flex gap-5 mt-3">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full" /> Paid ({paidCount})
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="w-2.5 h-2.5 bg-amber-400 rounded-full" /> Delayed ({delayedCount})
                  </span>
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full" /> Unpaid ({unpaidCount})
                  </span>
                </div>
              </div>
            )}

            {/* Trade Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-card">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
                <p className="text-sm font-semibold text-slate-800">Trade History</p>
                <button
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-1.5 text-xs text-brand-800 hover:text-brand-700 font-medium"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Trade
                </button>
              </div>
              <div className="px-6 py-4">
                <TradeTable trades={localTrades} />
              </div>
            </div>

            {/* Risk Advisory */}
            <div className={`rounded-2xl border p-5 ${
              risk === 'Low'    ? 'bg-emerald-50 border-emerald-200' :
              risk === 'Medium' ? 'bg-amber-50   border-amber-200'   :
                                  'bg-red-50     border-red-200'
            }`}>
              <p className={`text-sm font-semibold mb-1 ${
                risk === 'Low' ? 'text-emerald-800' : risk === 'Medium' ? 'text-amber-800' : 'text-red-800'
              }`}>
                {risk === 'Low'    && '✅ Low Risk — Recommended for credit'}
                {risk === 'Medium' && '⚠️ Medium Risk — Proceed with caution'}
                {risk === 'High'   && '🚨 High Risk — Not recommended for credit'}
              </p>
              <p className={`text-xs leading-relaxed ${
                risk === 'Low' ? 'text-emerald-700' : risk === 'Medium' ? 'text-amber-700' : 'text-red-700'
              }`}>
                {risk === 'Low'    && 'This business has a strong payment record. Trade history indicates reliable credit behaviour. Safe to extend standard credit terms.'}
                {risk === 'Medium' && 'This business has some delayed payments on record. Consider shorter credit periods or request advance payment. Review trade history carefully.'}
                {risk === 'High'   && 'Significant unpaid or severely delayed trades detected. We strongly advise against extending credit without secured collateral or upfront payment.'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <SubmitTradeModal
          gst={business.gst}
          businessName={business.name}
          onClose={() => setShowModal(false)}
          onSubmit={handleNewTrade}
        />
      )}
    </div>
  );
}
