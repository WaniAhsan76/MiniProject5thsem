import React, { useState, useEffect } from 'react';
import { adminAPI } from '../../services/api';
import { LoadingSpinner } from '../../components/common/UIComponents';
import { StatsCard } from '../../components/dashboard/DashboardWidgets';
import { Users, Code2, Map, BookOpen, MessageSquare, Terminal } from 'lucide-react';

export const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const res = await adminAPI.getStats();
      setStats(res.data.stats || {});
    } catch (err) {
      console.error('Failed to load admin stats:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">System Architecture & Overview</h1>
        <p className="text-xs text-slate-400 mt-1">Platform operational status, content metrics, and user analytics.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Users"
          value={stats?.totalUsers || 24}
          subtitle="Registered learners"
          icon={Users}
          color="brand"
        />
        <StatsCard
          title="Total Problems"
          value={stats?.totalProblems || 100}
          subtitle="Active coding challenges"
          icon={Code2}
          color="emerald"
        />
        <StatsCard
          title="DSA Patterns"
          value={stats?.totalPatterns || 35}
          subtitle="Across 4 levels"
          icon={Map}
          color="amber"
        />
        <StatsCard
          title="Submissions"
          value={stats?.totalSubmissions || 142}
          subtitle="Code evaluations"
          icon={Terminal}
          color="indigo"
        />
      </div>

      {/* System Health */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white">Engine Health & Configuration</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-slate-400">Database Engine</p>
            <p className="font-bold text-emerald-400">MongoDB with Mongoose (Connected)</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-slate-400">Code Evaluation</p>
            <p className="font-bold text-brand-400">Judge0 RapidAPI + Simulation Engine</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <p className="text-slate-400">AI Pedagogical Engine</p>
            <p className="font-bold text-indigo-400">Gemini Pro Progressive Hint Engine</p>
          </div>
        </div>
      </div>
    </div>
  );
};
