import React, { useState, useEffect } from 'react';
import { studyPlanAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { Calendar, Clock, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export const StudyPlans = () => {
  const { isAuthenticated } = useAuth();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const res = await studyPlanAPI.getAll();
      setPlans(res.data.studyPlans || []);
    } catch (err) {
      console.error('Failed to load study plans:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async (plan) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to enroll in a study plan');
      return;
    }
    try {
      setEnrollingId(plan._id);
      await studyPlanAPI.enroll(plan._id);
      setPlans((prev) =>
        prev.map((p) => (p._id === plan._id ? { ...p, isEnrolled: true } : p))
      );
      toast.success(`Enrolled in ${plan.title}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to enroll in study plan');
    } finally {
      setEnrollingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-3">
          <Sparkles className="w-3.5 h-3.5" /> Guided Daily Tracks
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Curated DSA Study Plans
        </h1>
        <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
          Structured, time-bound roadmaps with daily problem checklists to take you from core syntax to placement readiness.
        </p>
      </div>

      {/* Grid of Study Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const daysCount = plan.durationDays || plan.duration || plan.days?.length || 14;
          const pct = plan.progressPercentage || 0;
          const completedCount = plan.completedDays?.length || 0;

          return (
            <div
              key={plan._id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-brand-500/40 transition-all group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 font-semibold flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" /> {daysCount} Days
                  </span>
                  <div className="flex items-center gap-2">
                    {plan.isEnrolled && (
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold">
                        Enrolled
                      </span>
                    )}
                    <span className="text-xs text-slate-400 font-medium capitalize">
                      {(plan.difficulty || 'all-levels').replace('-', ' ')}
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
                  {plan.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {plan.description}
                </p>

                {/* Progress Bar */}
                <div className="mt-5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>Progress ({completedCount}/{plan.days?.length || daysCount} days)</span>
                    <span className="font-semibold text-emerald-400">{pct}%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-brand-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                {/* Quick Summary Highlights */}
                <div className="mt-5 pt-4 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>{plan.days?.length || daysCount} Structured Daily Modules</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-brand-400" />
                    <span>Daily Checklists + Linked Practice Questions</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-2">
                {!plan.isEnrolled && (
                  <button
                    type="button"
                    disabled={enrollingId === plan._id}
                    onClick={() => handleEnroll(plan)}
                    className="px-3.5 py-2.5 rounded-xl font-semibold text-brand-300 bg-brand-500/10 hover:bg-brand-500/20 border border-brand-500/30 text-xs transition-colors flex-shrink-0 disabled:opacity-50"
                  >
                    {enrollingId === plan._id ? 'Enrolling...' : 'Enroll'}
                  </button>
                )}
                <Link
                  to={`/study-plans/${plan.slug || plan._id}`}
                  className="flex-1 py-2.5 px-3 rounded-xl font-semibold text-white bg-slate-800 hover:bg-brand-600 transition-colors text-xs flex items-center justify-center gap-2"
                >
                  {plan.isEnrolled ? 'Continue Schedule' : 'View Schedule'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
