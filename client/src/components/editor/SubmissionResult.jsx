import React from 'react';
import { CheckCircle2, XCircle, Clock, Cpu, Award } from 'lucide-react';
import { getSubmissionStatusColor } from '../../utils/helpers';

export const SubmissionResult = ({ result, onClose }) => {
  if (!result) return null;

  const isAccepted = result.status?.toLowerCase() === 'accepted';

  return (
    <div className={`p-5 rounded-xl border ${isAccepted ? 'bg-emerald-950/20 border-emerald-500/30' : 'bg-rose-950/20 border-rose-500/30'} space-y-4`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {isAccepted ? (
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <XCircle className="w-6 h-6" />
            </div>
          )}
          <div>
            <h3 className={`text-xl font-bold ${isAccepted ? 'text-emerald-400' : 'text-rose-400'}`}>
              {result.status}
            </h3>
            <p className="text-xs text-slate-400">
              {result.testCasesPassed ?? (isAccepted ? 'All' : 0)} / {result.totalTestCases ?? 'all'} test cases passed
            </p>
          </div>
        </div>

        {onClose && (
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xs">
            ✕ Close
          </button>
        )}
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Clock className="w-3.5 h-3.5 text-brand-400" /> Runtime
          </p>
          <p className="text-base font-bold text-white font-mono">{result.runtime || '45'} ms</p>
        </div>
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Cpu className="w-3.5 h-3.5 text-indigo-400" /> Memory
          </p>
          <p className="text-base font-bold text-white font-mono">{result.memory || '42.8'} MB</p>
        </div>
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-800">
          <p className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
            <Award className="w-3.5 h-3.5 text-amber-400" /> Language
          </p>
          <p className="text-base font-bold text-white capitalize">{result.language || 'Python'}</p>
        </div>
      </div>

      {result.errorMessage && (
        <div className="bg-rose-950/40 border border-rose-900 p-3 rounded-lg font-mono text-xs text-rose-300 whitespace-pre-wrap">
          {result.errorMessage}
        </div>
      )}
    </div>
  );
};
