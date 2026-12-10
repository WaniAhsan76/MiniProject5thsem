import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { userAPI, achievementAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import {
  Mail,
  GraduationCap,
  Code2,
  Award,
  Flame,
  CheckCircle2,
} from 'lucide-react';

export const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfileAndBadges();
  }, []);

  const fetchProfileAndBadges = async () => {
    try {
      setLoading(true);
      const [profRes, badgeRes] = await Promise.all([
        userAPI.getProfile().catch(() => ({ data: { user } })),
        achievementAPI.getAll().catch(() => ({ data: { achievements: [] } })),
      ]);

      setProfile(profRes.data.user || user);
      setBadges(badgeRes.data.achievements || []);
    } catch (err) {
      console.error('Failed to load profile:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const displayName = profile?.fullName || profile?.name || 'Student Learner';
  const unlockedIds = new Set(
    (profile?.achievements || []).map((a) => (typeof a === 'string' ? a : a._id))
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Profile Header Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center text-3xl font-extrabold text-white shadow-xl shadow-brand-500/20 flex-shrink-0">
          {displayName[0]?.toUpperCase() || 'U'}
        </div>

        <div className="flex-1 text-center sm:text-left space-y-2">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl font-bold text-white">{displayName}</h1>
              <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                <Mail className="w-3.5 h-3.5" /> {profile?.email}
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20 self-center sm:self-auto">
              {profile?.role === 'admin' ? 'Administrator' : 'Student Learner'}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 pt-2">
            <span className="flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
              {profile?.collegeName || profile?.educationLevel || 'Undergraduate'}
            </span>
            <span className="flex items-center gap-1">
              <Code2 className="w-3.5 h-3.5 text-amber-400" />
              Primary:{' '}
              <span className="capitalize text-slate-300 font-semibold">
                {profile?.preferredLanguage || profile?.languagePreference || 'Python'}
              </span>
            </span>
            <span className="flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-rose-400" />
              Streak: {profile?.currentStreak ?? 0} Days
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              Solved: {profile?.problemsSolved?.length || 0} Problems ({profile?.points || 0} pts)
            </span>
          </div>
        </div>
      </div>

      {/* Gamification Achievements Grid */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-400" /> Achievement Badges
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Unlock badges by solving questions, maintaining streaks, and mastering patterns.
            </p>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            {unlockedIds.size} / {badges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {badges.map((b, idx) => {
            const isUnlocked = unlockedIds.has(b._id);
            return (
              <div
                key={b._id || idx}
                className={`p-4 rounded-xl border text-center flex flex-col items-center justify-between transition-all ${
                  isUnlocked
                    ? 'bg-slate-900 border-amber-500/30 text-white shadow-lg shadow-amber-500/5'
                    : 'bg-slate-950/60 border-slate-800/80 text-slate-500 opacity-60'
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-3 ${
                    isUnlocked ? 'bg-amber-500/20' : 'bg-slate-800'
                  }`}
                >
                  {b.icon || '🏆'}
                </div>
                <h4 className="text-xs font-bold truncate w-full">{b.name}</h4>
                <p className="text-[10px] text-slate-400 mt-1 line-clamp-2 leading-tight">
                  {b.description}
                </p>
                <span
                  className={`mt-3 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                    isUnlocked ? 'bg-emerald-500/10 text-emerald-400' : 'bg-slate-800 text-slate-500'
                  }`}
                >
                  {isUnlocked ? 'Unlocked ✓' : 'Locked'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
