import React, { useState, useEffect } from 'react';
import { studyPlanAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { BookOpen, Calendar, Clock, Trophy, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const StudyPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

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
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Curated DSA Study Plans
        </h1>
        <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
          Structured, time-bound roadmaps designed to take you from foundational syntax to top-tier technical placement readiness.
        </p>
      </div>

      {/* Grid of Study Plans */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between hover:border-brand-500/40 transition-all group"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs px-2.5 py-1 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 font-semibold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {plan.durationDays} Days
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  {plan.difficulty || 'All Levels'}
                </span>
              </div>

              <h3 className="text-xl font-bold text-white group-hover:text-brand-300 transition-colors">
                {plan.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                {plan.description}
              </p>

              {/* Quick Summary Highlights */}
              <div className="mt-6 pt-4 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{plan.days?.length || plan.durationDays} Structured Daily Modules</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-brand-400" />
                  <span>Target: 2-3 Problems / Day</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800">
              <Link
                to={`/study-plans/${plan.slug || plan._id}`}
                className="w-full py-2.5 rounded-xl font-semibold text-white bg-slate-800 hover:bg-brand-600 transition-colors text-xs flex items-center justify-center gap-2"
              >
                View Study Plan Schedule
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
