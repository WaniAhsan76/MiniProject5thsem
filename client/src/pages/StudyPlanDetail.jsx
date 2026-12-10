import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { studyPlanAPI, problemAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { getDifficultyBadgeClass } from '../utils/helpers';
import { ArrowLeft, CheckCircle2, Circle, Sparkles, Calendar, ArrowRight } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

export const StudyPlanDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [filterMode, setFilterMode] = useState('All'); // All, Pending, Completed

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

  const handleEnroll = async () => {
    if (!isAuthenticated) {
      toast.error('Please sign in to enroll in this study plan');
      return;
    }
    try {
      setEnrolling(true);
      await studyPlanAPI.enroll(plan._id);
      setPlan((prev) => ({ ...prev, isEnrolled: true }));
      toast.success(`Enrolled in ${plan.title}!`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not enroll');
    } finally {
      setEnrolling(false);
    }
  };

  const handleToggleDay = async (dayNum) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to track daily progress');
      return;
    }
    try {
      const res = await studyPlanAPI.updateProgress(plan._id, dayNum);
      const updatedDays = res.data.completedDays || [];
      setPlan((prev) => {
        const total = prev.days?.length || 1;
        return {
          ...prev,
          isEnrolled: true,
          completedDays: updatedDays,
          progressPercentage: Math.round((updatedDays.length / total) * 100),
          days: (prev.days || []).map((d) => ({
            ...d,
            isCompleted: updatedDays.includes(d.day),
          })),
        };
      });
      toast.success(
        updatedDays.includes(dayNum)
          ? `Day ${dayNum} marked completed!`
          : `Day ${dayNum} marked incomplete`
      );
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update day progress');
    }
  };

  const handleToggleProblem = async (problemId) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to mark problems as completed');
      return;
    }
    try {
      const res = await problemAPI.toggleComplete(problemId);
      const isSolvedNow = res.data.isSolved;
      setPlan((prev) => ({
        ...prev,
        days: (prev.days || []).map((d) => ({
          ...d,
          problems: (d.problems || []).map((p) =>
            p._id === problemId ? { ...p, isSolved: isSolvedNow } : p
          ),
        })),
      }));
      toast.success(isSolvedNow ? 'Problem marked completed!' : 'Problem unmarked');
    } catch (err) {
      toast.error('Could not update problem completion');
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

  const totalDays = plan.days?.length || plan.durationDays || plan.duration || 0;
  const completedCount = plan.completedDays?.length || (plan.days || []).filter((d) => d.isCompleted).length;
  const progressPct = totalDays > 0 ? Math.round((completedCount / totalDays) * 100) : 0;

  const visibleDays = (plan.days || []).filter((d) => {
    if (filterMode === 'Completed') return d.isCompleted;
    if (filterMode === 'Pending') return !d.isCompleted;
    return true;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header & Progress */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div>
          <Link to="/study-plans" className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:underline mb-4">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Study Plans
          </Link>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {plan.durationDays || plan.duration || totalDays}-Day Track
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 capitalize">
                  {(plan.difficulty || 'all-levels').replace('-', ' ')}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold text-white mt-1.5">{plan.title}</h1>
              <p className="text-sm text-slate-400 mt-2 max-w-2xl">{plan.description}</p>
            </div>

            <div className="flex-shrink-0">
              {plan.isEnrolled ? (
                <span className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> Enrolled in Plan
                </span>
              ) : (
                <button
                  onClick={handleEnroll}
                  disabled={enrolling}
                  className="px-5 py-2.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-500 text-xs inline-flex items-center gap-2 transition-colors shadow-lg shadow-brand-500/20 disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  {enrolling ? 'Enrolling...' : 'Enroll in This Plan'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Plan Progress Bar */}
        <div className="pt-4 border-t border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-300">
              Overall Completion: {completedCount} / {totalDays} Days Completed
            </span>
            <span className="text-emerald-400">{progressPct}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-brand-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Days Breakdown */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-white">Daily Schedule & Target Problems</h2>

          <div className="flex items-center gap-2">
            {['All', 'Pending', 'Completed'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilterMode(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  filterMode === tab
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleDays.map((dayItem, idx) => {
            const dayTitle = dayItem.title || dayItem.topic || `Day ${dayItem.day} Practice`;
            const topicList = dayItem.topics || [];
            const dayProblems = dayItem.problems || [];

            return (
              <div
                key={dayItem._id || idx}
                className={`p-5 rounded-2xl border transition-colors space-y-4 ${
                  dayItem.isCompleted
                    ? 'bg-emerald-500/[0.04] border-emerald-500/30'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start sm:items-center gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        dayItem.isCompleted
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-slate-800 text-brand-400'
                      }`}
                    >
                      D{dayItem.day}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-white">{dayTitle}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {dayItem.description || 'Focus on core pattern practice'}
                      </p>
                      {topicList.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {topicList.map((topic, tIdx) => (
                            <span
                              key={tIdx}
                              className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-950 border border-slate-800 text-slate-300"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleDay(dayItem.day)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors inline-flex items-center gap-1.5 border ${
                        dayItem.isCompleted
                          ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400'
                      }`}
                    >
                      {dayItem.isCompleted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" /> Day Done ✓
                        </>
                      ) : (
                        <>
                          <Circle className="w-3.5 h-3.5" /> Mark Day Done
                        </>
                      )}
                    </button>

                    {dayProblems.length === 0 && (
                      <Link
                        to={`/problems?search=${encodeURIComponent(topicList[0] || dayTitle)}`}
                        className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-semibold text-white transition-colors"
                      >
                        Practice →
                      </Link>
                    )}
                  </div>
                </div>

                {/* Linked Day Problems */}
                {dayProblems.length > 0 && (
                  <div className="pt-3 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {dayProblems.map((prob) => (
                      <div
                        key={prob._id}
                        className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-950 border border-slate-800/90 hover:border-brand-500/40 transition-colors"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <button
                            type="button"
                            onClick={() => handleToggleProblem(prob._id)}
                            title={prob.isSolved ? 'Mark incomplete' : 'Mark completed'}
                            className="flex-shrink-0"
                          >
                            {prob.isSolved ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-600 hover:text-emerald-400 transition-colors" />
                            )}
                          </button>

                          <Link
                            to={`/problems/${prob.slug || prob._id}`}
                            className="text-xs font-semibold text-slate-200 hover:text-brand-400 truncate"
                          >
                            #{prob.problemNumber} {prob.title}
                          </Link>
                        </div>

                        <div className="flex items-center gap-2 flex-shrink-0">
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${getDifficultyBadgeClass(
                              prob.difficulty
                            )}`}
                          >
                            {prob.difficulty}
                          </span>
                          <Link
                            to={`/problems/${prob.slug || prob._id}`}
                            className="text-slate-400 hover:text-brand-400"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
