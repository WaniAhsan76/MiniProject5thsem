import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { patternAPI, problemAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { ProblemTable } from '../components/problems/ProblemTable';
import {
  BookOpen,
  Code2,
  CheckCircle2,
  ArrowLeft,
  Lightbulb,
  AlertTriangle,
  Clock,
  Cpu,
  Layers,
  HelpCircle,
} from 'lucide-react';

export const PatternDetail = () => {
  const { id } = useParams();
  const [pattern, setPattern] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeLang, setActiveLang] = useState('python');

  useEffect(() => {
    fetchPattern();
  }, [id]);

  const fetchPattern = async () => {
    try {
      setLoading(true);
      const res = await patternAPI.getBySlug(id);
      setPattern(res.data.pattern);
      setProblems(res.data.problems || []);
    } catch (err) {
      console.error('Failed to load pattern:', err);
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

  if (!pattern) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Pattern not found.
      </div>
    );
  }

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
              Pattern #{pattern.patternNumber || 1} • Level {pattern.level}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">{pattern.name}</h1>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20">
            {problems.length} Practice Questions
          </span>
        </div>
      </div>

      {/* Pattern Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* When to Use */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-3">
          <div className="flex items-center gap-2 text-brand-400 font-semibold text-sm">
            <Lightbulb className="w-4 h-4" />
            <h3>When to Use This Pattern</h3>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {pattern.whenToUse || pattern.conceptExplanation || pattern.description}
          </p>
        </div>

        {/* How to Identify */}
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

        {/* Common Pitfalls & Mistakes */}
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

        {/* Pseudocode / Algorithmic Template */}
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

      {/* Practice Problems Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Associated Practice Problems</h2>
          <span className="text-xs text-slate-400">{problems.length} problems linked to this pattern</span>
        </div>

        {problems.length > 0 ? (
          <ProblemTable problems={problems} />
        ) : (
          <div className="p-8 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400 text-sm">
            Problems for this pattern will be unlocked in your learning path.
          </div>
        )}
      </div>

    </div>
  );
};
