import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { Flame, Target, Award, CheckCircle2, TrendingUp, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StatsCard = ({ title, value, subtitle, icon: Icon, color = 'brand' }) => {
  const colorMap = {
    brand: 'text-brand-400 bg-brand-500/10 border-brand-500/20',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    indigo: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
    rose: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
      {Icon && (
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${colorMap[color] || colorMap.brand}`}>
          <Icon className="w-6 h-6" />
        </div>
      )}
    </div>
  );
};

export const DifficultyChart = ({ easy = 0, medium = 0, hard = 0, total = 0 }) => {
  const data = [
    { name: 'Easy', value: easy, color: '#10b981' },
    { name: 'Medium', value: medium, color: '#f59e0b' },
    { name: 'Hard', value: hard, color: '#ef4444' },
  ];

  const solved = easy + medium + hard;
  const percentage = total > 0 ? Math.round((solved / total) * 100) : 0;

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-white">Difficulty Breakdown</h3>
        <span className="text-xs text-slate-400">{percentage}% completed</span>
      </div>

      <div className="flex items-center justify-center relative my-2">
        <div className="w-44 h-44">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={70}
                paddingAngle={4}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl font-bold text-white">{solved}</span>
          <span className="text-xs text-slate-400">/{total || 100} Solved</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 mt-4 text-center">
        <div className="bg-emerald-500/10 border border-emerald-500/20 p-2 rounded-xl">
          <p className="text-[11px] font-medium text-emerald-400">Easy</p>
          <p className="text-sm font-bold text-white mt-0.5">{easy}</p>
        </div>
        <div className="bg-amber-500/10 border border-amber-500/20 p-2 rounded-xl">
          <p className="text-[11px] font-medium text-amber-400">Medium</p>
          <p className="text-sm font-bold text-white mt-0.5">{medium}</p>
        </div>
        <div className="bg-rose-500/10 border border-rose-500/20 p-2 rounded-xl">
          <p className="text-[11px] font-medium text-rose-400">Hard</p>
          <p className="text-sm font-bold text-white mt-0.5">{hard}</p>
        </div>
      </div>
    </div>
  );
};

export const WeeklyActivityChart = ({ activityData = [] }) => {
  const formattedData = activityData.length > 0 ? activityData : [
    { day: 'Mon', problems: 2 },
    { day: 'Tue', problems: 4 },
    { day: 'Wed', problems: 1 },
    { day: 'Thu', problems: 5 },
    { day: 'Fri', problems: 3 },
    { day: 'Sat', problems: 6 },
    { day: 'Sun', problems: 2 },
  ];

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-white">Weekly Activity</h3>
        <span className="text-xs text-brand-400 font-medium">Problems Solved</span>
      </div>

      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={formattedData}>
            <XAxis dataKey="day" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }}
              labelStyle={{ color: '#94a3b8' }}
              itemStyle={{ color: '#0ea5e9' }}
            />
            <Bar dataKey="problems" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const ContributionCalendar = ({ calendarData = [] }) => {
  // Simple representation for GitHub-style squares (last 16 weeks)
  const weeks = 16;
  const daysPerWeek = 7;
  const totalDays = weeks * daysPerWeek;

  const getHeatColor = (count) => {
    if (!count || count === 0) return 'bg-slate-800/60';
    if (count === 1) return 'bg-brand-900 border border-brand-800';
    if (count === 2) return 'bg-brand-700 border border-brand-600';
    if (count >= 3) return 'bg-brand-500 border border-brand-400 shadow-sm shadow-brand-500/20';
    return 'bg-slate-800/60';
  };

  return (
    <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-semibold text-white">Coding Activity Calendar</h3>
        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-slate-800/60"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-900"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-700"></span>
          <span className="w-2.5 h-2.5 rounded-sm bg-brand-500"></span>
          <span>More</span>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="grid grid-flow-col grid-rows-7 gap-1.5 min-w-[500px]">
          {Array.from({ length: totalDays }).map((_, i) => {
            const count = i % 5 === 0 ? 3 : i % 3 === 0 ? 1 : i % 7 === 0 ? 2 : 0;
            return (
              <div
                key={i}
                title={`Activity day: ${count} submissions`}
                className={`w-3 h-3 rounded-sm ${getHeatColor(count)} hover:scale-125 transition-transform cursor-pointer`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};
