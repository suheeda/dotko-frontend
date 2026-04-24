import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Search, Building2, TrendingUp, ChevronRight, Shield, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import GSTSearchBar from '../components/GSTSearchBar';
import StatCard from '../components/StatCard';
import Badge from '../components/Badge';
import { recentSearches, businesses, trades } from '../data/dummyData';
import { calculateTrustScore, getRiskLevel, formatDate } from '../data/trustEngine';

export default function Dashboard() {
  const navigate = useNavigate();

  // Enrich recent searches with live score
  const enriched = recentSearches.map(s => {
    const bizTrades = trades[s.gst] || [];
    const score     = calculateTrustScore(bizTrades);
    const risk      = getRiskLevel(score);
    return { ...s, score, risk, tradeCount: bizTrades.length };
  });

  const totalBusinesses  = Object.keys(businesses).length;
  const avgScore         = Math.round(enriched.reduce((a, b) => a + b.score, 0) / enriched.length);
  const highRiskCount    = enriched.filter(e => e.risk === 'High').length;

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 fade-in">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Search any GST number or review recent lookups</p>
        </div>

        {/* Search Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Search className="w-4 h-4 text-brand-800" />
            <span className="font-semibold text-slate-800 text-sm">Business Lookup</span>
          </div>
          <GSTSearchBar placeholder="Enter GSTIN to generate trust report…" />
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard icon={Building2}  label="Businesses Indexed" value={totalBusinesses}  sub="Demo dataset" />
          <StatCard icon={TrendingUp} label="Avg Trust Score"    value={avgScore}          sub="Across recent searches" />
          <StatCard icon={Shield}     label="High Risk"          value={highRiskCount}      sub="Flagged entities" />
          <StatCard icon={Users}      label="Recent Searches"    value={enriched.length}   sub="Last 7 days" accent />
        </div>

        {/* Recent Searches */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-card">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-slate-500" />
              <span className="font-semibold text-slate-800 text-sm">Recent Searches</span>
            </div>
            <span className="text-xs text-slate-400">{enriched.length} records</span>
          </div>

          <div className="divide-y divide-slate-100">
            {enriched.map((s, i) => (
              <button
                key={s.gst}
                onClick={() => navigate(`/report/${s.gst}`)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-50 transition-colors group text-left"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-800 font-bold text-sm flex-shrink-0">
                    {s.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-sm group-hover:text-brand-800 transition-colors">
                      {s.name}
                    </p>
                    <p className="text-xs text-slate-400 font-mono mt-0.5">{s.gst}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-lg font-bold text-slate-900">{s.score}</p>
                    <p className="text-xs text-slate-400">{s.tradeCount} trades</p>
                  </div>
                  <Badge label={s.risk} />
                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-brand-800 transition-colors" />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Quick Access Grid */}
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(businesses).map(biz => {
            const bizTrades = trades[biz.gst] || [];
            const score     = calculateTrustScore(bizTrades);
            const risk      = getRiskLevel(score);
            return (
              <button
                key={biz.gst}
                onClick={() => navigate(`/report/${biz.gst}`)}
                className="bg-white rounded-xl border border-slate-200 p-4 text-left hover:shadow-card-hover hover:border-brand-200 transition-all group shadow-card"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-8 h-8 bg-brand-50 rounded-lg flex items-center justify-center text-brand-800 font-bold text-xs">
                    {biz.name.charAt(0)}
                  </div>
                  <Badge label={risk} />
                </div>
                <p className="font-semibold text-slate-800 text-sm group-hover:text-brand-800 transition-colors leading-snug">
                  {biz.name}
                </p>
                <p className="text-xs text-slate-400 font-mono mt-1">{biz.gst}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs text-slate-500">{biz.city}, {biz.state}</span>
                  <span className="text-lg font-bold text-slate-900">{score}</span>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}
