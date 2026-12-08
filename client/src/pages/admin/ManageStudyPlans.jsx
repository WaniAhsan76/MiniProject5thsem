import React, { useState, useEffect } from 'react';
import { studyPlanAPI } from '../../services/api';
import { LoadingSpinner } from '../../components/common/UIComponents';
import { BookOpen, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ManageStudyPlans = () => {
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
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Study Plans Management</h1>
        <p className="text-xs text-slate-400 mt-1">Review structured preparation tracks and challenge tracks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {plans.map((p) => (
          <div key={p._id} className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20">
                {p.durationDays} Days Track
              </span>
              <span className="text-xs text-slate-400 font-medium">{p.difficulty || 'All Levels'}</span>
            </div>
            <h3 className="text-base font-bold text-white">{p.title}</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{p.description}</p>
            <div className="pt-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
              <span>{p.days?.length || p.durationDays} Daily Modules</span>
              <Link to={`/study-plans/${p.slug || p._id}`} className="text-brand-400 hover:underline">
                View Schedule →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
