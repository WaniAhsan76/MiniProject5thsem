import React, { useState } from 'react';
import { Play, Send, CheckCircle2, XCircle, Clock, Cpu, AlertTriangle, Terminal } from 'lucide-react';
import { getSubmissionStatusColor } from '../../utils/helpers';

export const TestCasePanel = ({
  testCases = [],
  activeTab = 0,
  setActiveTab,
  customInput = '',
  setCustomInput,
  useCustomInput = false,
  setUseCustomInput,
  executionResult = null,
  isExecuting = false,
}) => {
  return (
    <div className="flex flex-col h-full bg-slate-900/60 border border-slate-800 rounded-xl overflow-hidden text-sm">
      {/* Header Tabs */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2 overflow-x-auto">
          {testCases.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setUseCustomInput(false);
                setActiveTab(index);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                !useCustomInput && activeTab === index
                  ? 'bg-slate-800 text-white font-semibold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              Case {index + 1}
            </button>
          ))}
          <button
            onClick={() => setUseCustomInput(true)}
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
              useCustomInput
                ? 'bg-slate-800 text-white font-semibold'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
            }`}
          >
            Custom Testcase
          </button>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex-1 overflow-y-auto space-y-4">
        {useCustomInput ? (
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1">Custom Input (stdin)</label>
            <textarea
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="e.g. [2,7,11,15]&#10;9"
              rows={4}
              className="w-full font-mono text-xs bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 focus:outline-none focus:border-brand-500"
            />
          </div>
        ) : (
          testCases[activeTab] && (
            <div className="space-y-3 font-mono text-xs">
              <div>
                <p className="text-slate-400 font-sans mb-1 text-[11px] uppercase tracking-wider">Input</p>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 text-slate-200 whitespace-pre-wrap">
                  {testCases[activeTab].input}
                </div>
              </div>
              <div>
                <p className="text-slate-400 font-sans mb-1 text-[11px] uppercase tracking-wider">Expected Output</p>
                <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800/80 text-emerald-400 whitespace-pre-wrap">
                  {testCases[activeTab].expectedOutput}
                </div>
              </div>
            </div>
          )
        )}

        {/* Execution Output (if available) */}
        {executionResult && (
          <div className="pt-3 border-t border-slate-800/80 font-mono text-xs space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-400 font-sans text-xs">Test Execution Result:</span>
              <span className={`px-2 py-0.5 rounded text-[11px] border ${getSubmissionStatusColor(executionResult.status)}`}>
                {executionResult.status}
              </span>
            </div>

            {executionResult.compile_output && (
              <div className="bg-rose-950/30 border border-rose-900/50 p-2.5 rounded-lg text-rose-300 whitespace-pre-wrap">
                {executionResult.compile_output}
              </div>
            )}

            {executionResult.stderr && (
              <div className="bg-rose-950/30 border border-rose-900/50 p-2.5 rounded-lg text-rose-300 whitespace-pre-wrap">
                {executionResult.stderr}
              </div>
            )}

            <div>
              <p className="text-slate-400 font-sans mb-1 text-[11px] uppercase tracking-wider">Your Output</p>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-slate-100 whitespace-pre-wrap">
                {executionResult.stdout || executionResult.output || '(No stdout produced)'}
              </div>
            </div>

            <div className="flex items-center gap-4 text-slate-400 text-[11px] pt-1">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {executionResult.time || '0.05'}s
              </span>
              <span className="flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5" /> {executionResult.memory || '14.2'} MB
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
