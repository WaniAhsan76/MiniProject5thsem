import React, { useState } from 'react';
import { Sparkles, Bot, ChevronRight, HelpCircle, AlertCircle, Lightbulb } from 'lucide-react';
import { aiAPI } from '../../services/api';

export const AITutorDrawer = ({ problem, userCode, language }) => {
  const [hintLevel, setHintLevel] = useState(0);
  const [hints, setHints] = useState({});
  const [loading, setLoading] = useState(false);
  const [codeReview, setCodeReview] = useState(null);
  const [reviewLoading, setReviewLoading] = useState(false);

  const fetchHint = async (level) => {
    if (hints[level]) {
      setHintLevel(level);
      return;
    }

    try {
      setLoading(true);
      const res = await aiAPI.getHint(problem._id, level);
      setHints((prev) => ({ ...prev, [level]: res.data.hint }));
      setHintLevel(level);
    } catch (err) {
      console.error('Error fetching hint:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleReviewCode = async () => {
    if (!userCode?.trim()) return;
    try {
      setReviewLoading(true);
      const res = await aiAPI.reviewCode(problem._id, userCode, language);
      setCodeReview(res.data.review);
    } catch (err) {
      console.error('Error reviewing code:', err);
    } finally {
      setReviewLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 p-3 rounded-xl bg-gradient-to-r from-brand-600/10 via-indigo-600/10 to-purple-600/10 border border-brand-500/20">
        <Sparkles className="w-5 h-5 text-brand-400 animate-pulse" />
        <div>
          <h4 className="text-sm font-semibold text-white">AI Learning Assistant</h4>
          <p className="text-xs text-slate-400">Get progressive clues without spoiling the complete answer.</p>
        </div>
      </div>

      {/* 3-Tier Progressive Hints */}
      <div className="space-y-3">
        <h5 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Progressive Hints</h5>
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => fetchHint(1)}
            className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-all ${
              hintLevel >= 1
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold mb-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint 1
            </div>
            <div className="text-[11px] text-slate-500">Conceptual Direction</div>
          </button>

          <button
            onClick={() => fetchHint(2)}
            className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-all ${
              hintLevel >= 2
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold mb-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint 2
            </div>
            <div className="text-[11px] text-slate-500">Approach & Pattern</div>
          </button>

          <button
            onClick={() => fetchHint(3)}
            className={`p-2.5 rounded-lg border text-xs font-medium text-left transition-all ${
              hintLevel >= 3
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center gap-1.5 font-semibold mb-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Hint 3
            </div>
            <div className="text-[11px] text-slate-500">Detailed Pseudocode</div>
          </button>
        </div>

        {loading && <p className="text-xs text-brand-400 animate-pulse">Generating progressive clue...</p>}

        {hintLevel > 0 && hints[hintLevel] && (
          <div className="p-4 rounded-xl bg-slate-900/90 border border-brand-500/30 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed shadow-lg">
            {hints[hintLevel]}
          </div>
        )}
      </div>

      {/* Code Review Feature */}
      <div className="space-y-3 pt-4 border-t border-slate-800">
        <div className="flex items-center justify-between">
          <div>
            <h5 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Analyze My Code</h5>
            <p className="text-xs text-slate-400">Detect logical bugs, edge cases, and time complexity.</p>
          </div>
          <button
            onClick={handleReviewCode}
            disabled={reviewLoading}
            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-medium transition-colors flex items-center gap-1"
          >
            <Bot className="w-3.5 h-3.5" />
            {reviewLoading ? 'Analyzing...' : 'Review Code'}
          </button>
        </div>

        {codeReview && (
          <div className="p-4 rounded-xl bg-slate-900 border border-indigo-500/30 text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">
            {codeReview}
          </div>
        )}
      </div>
    </div>
  );
};
