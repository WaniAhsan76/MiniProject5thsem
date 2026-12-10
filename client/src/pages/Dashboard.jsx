import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { progressAPI } from '../services/api';
import {
  StatsCard,
  DifficultyChart,
  WeeklyActivityChart,
  ContributionCalendar,
} from '../components/dashboard/DashboardWidgets';
import { LoadingSpinner } from '../components/common/UIComponents';
import { getStreakMessage } from '../utils/helpers';
import {
  Flame,
  Target,
  Award,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

export const Dashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [recommended, setRecommended] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [calendarData, setCalendarData] = useState([]);
  const [dailyGoal, setDailyGoal] = useState(user?.dailyGoal || 3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [analyticsRes, recRes, weeklyRes, actRes] = await Promise.all([
        progressAPI.getDashboard().catch(() => ({ data: {} })),
        progressAPI.getRecommended().catch(() => ({ data: { recommendations: [] } })),
        progressAPI.getWeeklyActivity().catch(() => ({ data: { weekly: [] } })),
        progressAPI.getActivity().catch(() => ({ data: { calendar: {} } })),
      ]);

      const statsData = analyticsRes.data?.data || analyticsRes.data || {};
      setAnalytics(statsData);
      if (statsData.dailyGoal) setDailyGoal(statsData.dailyGoal);
      setRecommended(recRes.data?.recommendations || recRes.data?.problems || []);
      setWeeklyData(weeklyRes.data?.weekly || []);

      const rawCal = actRes.data?.calendar || {};
      const formattedCal = Array.isArray(rawCal)
        ? rawCal
        : Object.entries(rawCal).map(([date, count]) => ({ date, count }));
      setCalendarData(formattedCal);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateDailyGoal = async (target) => {
    setDailyGoal(target);
    try {
      await progressAPI.setDailyGoal(target);
      toast.success(`Daily target updated to ${target} problems/day`);
    } catch (err) {
      console.error('Error updating goal:', err);
      toast.error('Failed to update daily goal');
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const solvedTotal = analytics?.solvedCount ?? user?.problemsSolved?.length ?? 0;
  const easySolved = analytics?.solvedByDifficulty?.easy || 0;
  const mediumSolved = analytics?.solvedByDifficulty?.medium || 0;
  const hardSolved = analytics?.solvedByDifficulty?.hard || 0;
  const currentStreak = analytics?.currentStreak ?? user?.currentStreak ?? 0;
  const longestStreak = analytics?.longestStreak ?? user?.longestStreak ?? 0;
  const points = analytics?.points ?? user?.points ?? solvedTotal * 15;
  const todayStr = new Date().toISOString().split('T')[0];
  const todaySolved =
    calendarData.find((c) => c.date === todayStr)?.count || 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-900/60 via-indigo-950/60 to-slate-900 border border-brand-500/20 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30">
                Pattern Learner
              </span>
              <span className="text-xs text-slate-400">Streak: {currentStreak} days</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Welcome back, {user?.fullName || user?.name || 'Engineer'}!
            </h1>
            <p className="text-sm text-slate-300 mt-1 max-w-xl">
              {getStreakMessage(currentStreak)}
            </p>
          </div>

          <Link
            to="/roadmap"
            className="px-5 py-2.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-lg shadow-brand-500/25 flex items-center gap-2 text-sm transition-all flex-shrink-0"
          >
            Continue Roadmap
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Top 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Problems Solved"
          value={solvedTotal}
          subtitle={`Out of ${analytics?.totalProblems || 100} problems`}
          icon={CheckCircle2}
          color="emerald"
        />
        <StatsCard
          title="Current Streak"
          value={`${currentStreak} Days`}
          subtitle={`Best: ${longestStreak} days`}
          icon={Flame}
          color="amber"
        />
        <StatsCard
          title="Daily Target"
          value={`${todaySolved} / ${dailyGoal}`}
          subtitle="Target problems today"
          icon={Target}
          color="brand"
        />
        <StatsCard
          title="Mastery Points"
          value={points}
          subtitle="Earned in practice"
          icon={Award}
          color="indigo"
        />
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DifficultyChart
          easy={easySolved}
          medium={mediumSolved}
          hard={hardSolved}
          total={analytics?.totalProblems || 100}
        />
        <div className="lg:col-span-2">
          <WeeklyActivityChart activityData={weeklyData} />
        </div>
      </div>

      {/* Contribution Calendar & Goal Customizer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ContributionCalendar calendarData={calendarData} />
        </div>

        {/* Daily Goal Widget */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-semibold text-white">Daily Target Setting</h3>
            </div>
            <p className="text-xs text-slate-400 mb-6 leading-relaxed">
              Stay disciplined by setting how many DSA problems you aim to conquer every day.
            </p>

            <div className="grid grid-cols-3 gap-2">
              {[2, 3, 5].map((target) => (
                <button
                  key={target}
                  onClick={() => handleUpdateDailyGoal(target)}
                  className={`py-3 rounded-xl border text-sm font-bold transition-all ${
                    dailyGoal === target
                      ? 'bg-brand-500/20 border-brand-500 text-brand-300 shadow-md'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {target} / day
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>Today's status:</span>
            <span className="font-semibold text-emerald-400">
              {todaySolved >= dailyGoal ? 'Goal Achieved!' : 'In Progress'}
            </span>
          </div>
        </div>
      </div>

      {/* Recommended Next Problems */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-400" />
            <h3 className="text-base font-semibold text-white">Recommended Next Practice</h3>
          </div>
          <Link to="/problems" className="text-xs font-semibold text-brand-400 hover:text-brand-300">
            View All Problems →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {recommended.length > 0 ? (
            recommended.map((prob) => (
              <Link
                key={prob._id}
                to={`/problems/${prob.slug || prob._id}`}
                className="p-4 rounded-xl bg-slate-950 border border-slate-800 hover:border-brand-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-slate-500">#{prob.problemNumber}</span>
                    <span className="text-[11px] px-2 py-0.5 rounded font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {prob.difficulty}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white group-hover:text-brand-400 transition-colors">
                    {prob.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{prob.pattern?.name || 'Algorithmic Pattern'}</p>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-brand-400 font-medium">
                  <span>Solve problem</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-3 text-center py-6 text-slate-400 text-sm">
              <Link to="/problems" className="text-brand-400 font-medium hover:underline">
                Explore the problem set
              </Link>{' '}
              to generate your customized recommendations.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
