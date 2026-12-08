import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { studyPlanAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { Calendar, ArrowLeft, CheckCircle2, ChevronRight, BookOpen } from 'lucide-react';

export const StudyPlanDetail = () => {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlan();
  }, [id]);

  const fetchPlan = async () => {
    try {
      setLoading(true);
      const res = await studyPlanAPI.getById(id);
      setPlan(res.data.studyPlan);
    } catch (err) {
      console.error('Failed to fetch plan:', err);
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

  if (!plan) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Study Plan not found.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      <div>
        <Link to="/study-plans" className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:underline mb-4">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Study Plans
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
              {plan.durationDays}-Day Track
            </span>
            <h1 className="text-3xl font-extrabold text-white mt-1">{plan.title}</h1>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">{plan.description}</p>
          </div>
        </div>
      </div>

      {/* Days Breakdown */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-white">Daily Schedule & Target Problems</h2>
        
        <div className="space-y-3">
          {plan.days?.map((dayItem, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start sm:items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-xs font-bold text-brand-400 flex-shrink-0">
                  D{dayItem.day}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-white">{dayItem.topic}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">{dayItem.description || 'Focus on core pattern practice'}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={`/problems?search=${encodeURIComponent(dayItem.topic)}`}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-brand-600 text-xs font-semibold text-slate-200 hover:text-white transition-colors"
                >
                  Practice Questions →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
