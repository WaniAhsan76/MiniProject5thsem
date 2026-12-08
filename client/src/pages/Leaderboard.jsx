import React, { useState, useEffect } from 'react';
import { leaderboardAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { Trophy, Flame, Award, Medal, Crown } from 'lucide-react';

export const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState('all-time'); // weekly, monthly, all-time, streak
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeaderboard();
  }, [filter]);

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const res = await leaderboardAPI.get({ timeframe: filter });
      setUsers(res.data.leaderboard || []);
    } catch (err) {
      console.error('Failed to load leaderboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const getRankBadge = (rank) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-amber-400 fill-amber-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-slate-300 fill-slate-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-700 fill-amber-700" />;
    return <span className="text-slate-400 font-mono text-sm">#{rank}</span>;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div className="text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold mb-3">
          <Trophy className="w-3.5 h-3.5" /> Community Rankings
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Global DSA Leaderboard
        </h1>
        <p className="mt-2 text-slate-400 text-sm">
          Celebrate top problem-solvers, consistency streaks, and interview preparation champions.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-center gap-2">
        {[
          { id: 'all-time', label: 'All-Time' },
          { id: 'monthly', label: 'This Month' },
          { id: 'weekly', label: 'This Week' },
          { id: 'streak', label: 'Top Streaks' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              filter === tab.id
                ? 'bg-brand-600 text-white shadow-md shadow-brand-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      {loading ? (
        <div className="min-h-[400px] flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-2xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <th className="py-3.5 px-6 w-16 text-center">Rank</th>
                <th className="py-3.5 px-6">Learner</th>
                <th className="py-3.5 px-4 text-center">Solved</th>
                <th className="py-3.5 px-4 text-center">Streak</th>
                <th className="py-3.5 px-6 text-right">Points</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {users.map((u, idx) => (
                <tr key={u._id || idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-4 px-6 text-center flex items-center justify-center">
                    {getRankBadge(idx + 1)}
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                        {u.name?.[0]?.toUpperCase() || 'U'}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.collegeName || 'Software Engineer'}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center font-mono font-medium text-slate-200">
                    {u.solvedCount || u.totalSolved || 0}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">
                      <Flame className="w-3 h-3 fill-amber-400" />
                      {u.streak?.current || u.currentStreak || 0}d
                    </span>
                  </td>
                  <td className="py-4 px-6 text-right font-mono font-bold text-brand-400">
                    {u.points || ((u.solvedCount || 0) * 15)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
