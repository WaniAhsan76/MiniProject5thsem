import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { patternAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { ProblemTable } from '../components/problems/ProblemTable';
import {
  BookOpen,
  Code2,
  CheckCircle2,
  ArrowLeft,
  Lightbulb,
  AlertTriangle,
  Layers,
} from 'lucide-react';

export const PatternDetail = () => {
  const { id } = useParams();
  const [pattern, setPattern] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState('python');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    fetchPattern();
  }, [id]);

  const fetchPattern = async () => {
    try {
      setLoading(true);
      const res = await patternAPI.getBySlug(id);
      const pat = res.data.pattern;
      setPattern(pat);
      setProblems(res.data.problems || pat?.problems || []);
    } catch (err) {
      console.error('Failed to load pattern:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = (problemId, isSolvedNow) => {
    setProblems((prev) =>
      prev.map((p) => (p._id === problemId ? { ...p, isSolved: isSolvedNow } : p))
    );
  };

  const counts = useMemo(() => {
    const solved = problems.filter((p) => p.isSolved).length;
    const easy = problems.filter((p) => p.difficulty === 'Easy').length;
    const medium = problems.filter((p) => p.difficulty === 'Medium').length;
    const hard = problems.filter((p) => p.difficulty === 'Hard').length;
    return { total: problems.length, solved, easy, medium, hard };
  }, [problems]);

  const filteredProblems = useMemo(() => {
    return problems.filter((p) => {
      if (difficultyFilter !== 'All' && p.difficulty !== difficultyFilter) return false;
      if (statusFilter === 'Solved' && !p.isSolved) return false;
      if (statusFilter === 'Unsolved' && p.isSolved) return false;
      return true;
    });
  }, [problems, difficultyFilter, statusFilter]);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!pattern) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Pattern not found.
      </div>
    );
  }

  const progressPct = counts.total > 0 ? Math.round((counts.solved / counts.total) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Breadcrumb */}
      <div>
        <Link to="/roadmap" className="inline-flex items-center gap-1.5 text-xs text-brand-400 hover:underline mb-4">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Roadmap
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono font-semibold text-brand-400 uppercase tracking-wider">
              Pattern #{pattern.patternNumber || pattern.order || 1} • Level {pattern.level}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{pattern.name}</h1>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20">
                {counts.total} Practice Questions
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> {counts.solved}/{counts.total} Done ({progressPct}%)
              </span>
            </div>
            <div className="w-48 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-brand-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-brand-400 font-semibold text-sm">
            <Lightbulb className="w-4 h-4" />
            <h3>When to Use This Pattern</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {pattern.whenToUse || pattern.conceptExplanation || pattern.description}
          </p>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-indigo-400 font-semibold text-sm">
            <Layers className="w-4 h-4" />
            <h3>How to Identify in Problems</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {pattern.howToIdentify || 'Look for sorted inputs, subarray optimization criteria, or pair finding requirements.'}
          </p>
        </div>
      </div>

      {/* Deep-Dive Theory & Pseudocode */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-brand-400" />
          Understand Before You Code
        </h3>
        <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
          {pattern.conceptExplanation || pattern.description}
        </div>

        {pattern.commonMistakes && (
          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" /> Common Mistakes to Avoid
            </div>
            <p className="text-xs sm:text-sm text-amber-200/90 leading-relaxed whitespace-pre-wrap">
              {pattern.commonMistakes}
            </p>
          </div>
        )}

        {pattern.pseudocode && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Algorithmic Pseudocode</h4>
            <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
              {pattern.pseudocode}
            </pre>
          </div>
        )}
      </div>

      {/* Code Implementations (Python / Java) */}
      {(pattern.pythonCode || pattern.javaCode) && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-brand-400" />
              Standard Pattern Implementation
            </h3>
            <div className="flex gap-2">
              <button
                onClick={() => setActiveLang('python')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${activeLang === 'python' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Python 3
              </button>
              <button
                onClick={() => setActiveLang('java')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold ${activeLang === 'java' ? 'bg-brand-600 text-white' : 'bg-slate-800 text-slate-400'}`}
              >
                Java
              </button>
            </div>
          </div>

          <pre className="p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto leading-relaxed">
            {activeLang === 'python' ? pattern.pythonCode : pattern.javaCode}
          </pre>
        </div>
      )}

      {/* Practice Problems Section with Difficulty & Completion Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-white">Associated Practice Problems</h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Filter by difficulty or click the check icon on any question to mark it completed.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: `All (${counts.total})`, value: 'All', activeClass: 'bg-brand-600 text-white' },
              { label: `Easy (${counts.easy})`, value: 'Easy', activeClass: 'bg-emerald-600 text-white' },
              { label: `Medium (${counts.medium})`, value: 'Medium', activeClass: 'bg-amber-600 text-white' },
              { label: `Hard (${counts.hard})`, value: 'Hard', activeClass: 'bg-rose-600 text-white' },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setDifficultyFilter(tab.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  difficultyFilter === tab.value
                    ? tab.activeClass
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-900 border border-slate-800 rounded-lg px-3 py-1.5 text-xs font-medium text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="All">All Statuses</option>
              <option value="Solved">Completed</option>
              <option value="Unsolved">Not Completed</option>
            </select>
          </div>
        </div>

        {filteredProblems.length > 0 ? (
          <ProblemTable problems={filteredProblems} onToggleComplete={handleToggleComplete} />
        ) : (
          <div className="p-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400 text-sm space-y-2">
            <p>
              {problems.length > 0
                ? `No ${difficultyFilter !== 'All' ? difficultyFilter : ''} questions match your current filter.`
                : 'No questions linked to this pattern yet.'}
            </p>
            {problems.length > 0 && (
              <button
                onClick={() => {
                  setDifficultyFilter('All');
                  setStatusFilter('All');
                }}
                className="text-xs font-semibold text-brand-400 hover:underline"
              >
                Show all {problems.length} questions
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
