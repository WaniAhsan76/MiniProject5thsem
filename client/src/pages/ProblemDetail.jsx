import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { problemAPI, executeAPI, submissionAPI, bookmarkAPI, noteAPI } from '../services/api';
import { CodeEditor } from '../components/editor/CodeEditor';
import { TestCasePanel } from '../components/editor/TestCasePanel';
import { SubmissionResult } from '../components/editor/SubmissionResult';
import { AITutorDrawer } from '../components/editor/AITutorDrawer';
import { LoadingSpinner } from '../components/common/UIComponents';
import { getDifficultyBadgeClass } from '../utils/helpers';
import toast from 'react-hot-toast';
import {
  Play,
  Send,
  Bookmark,
  FileText,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  BookOpen,
  MessageSquare,
  History,
  Tag,
  Clock,
  Cpu
} from 'lucide-react';

export const ProblemDetail = () => {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [activeLeftTab, setActiveLeftTab] = useState('description'); // description, editorial, submissions, notes, ai
  const [activeTestCaseTab, setActiveTestCaseTab] = useState(0);
  const [customInput, setCustomInput] = useState('');
  const [useCustomInput, setUseCustomInput] = useState(false);

  // Execution states
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionResult, setExecutionResult] = useState(null);
  const [submissionResult, setSubmissionResult] = useState(null);
  const [userSubmissions, setUserSubmissions] = useState([]);

  // Bookmark, Completion & Note
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const [togglingComplete, setTogglingComplete] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);

  useEffect(() => {
    fetchProblemDetails();
  }, [id]);

  useEffect(() => {
    if (problem && problem.starterCode) {
      setCode(problem.starterCode[language] || '# Write your solution here');
    }
  }, [language, problem]);

  const fetchProblemDetails = async () => {
    try {
      setLoading(true);
      const res = await problemAPI.getById(id);
      const prob = res.data.problem;
      setProblem(prob);
      setIsBookmarked(prob.isBookmarked || res.data.isBookmarked || false);
      setIsSolved(prob.isSolved || res.data.isSolved || false);

      if (prob.starterCode) {
        setCode(prob.starterCode[language] || '# Write your solution here');
      }

      // Fetch user's previous note on this problem
      try {
        const noteRes = await noteAPI.getByProblem(prob._id);
        if (noteRes.data.note) {
          setNoteContent(noteRes.data.note.content || '');
        }
      } catch (e) {}

      // Fetch user's submission history
      try {
        const subRes = await submissionAPI.getUserSubmissions(prob._id);
        setUserSubmissions(subRes.data.submissions || []);
      } catch (e) {}

    } catch (err) {
      console.error('Failed to load problem:', err);
    } finally {
      setLoading(false);
    }
  };

  const visibleTestCases =
    problem?.visibleTestCases && problem.visibleTestCases.length > 0
      ? problem.visibleTestCases
      : (problem?.testCases || []).filter((tc) => !tc.isHidden);

  const handleRunCode = async () => {
    try {
      setIsExecuting(true);
      setExecutionResult(null);

      const selectedCase = visibleTestCases[activeTestCaseTab];
      const stdin = useCustomInput ? customInput : selectedCase?.input || '';
      const expectedOutput = useCustomInput ? '' : selectedCase?.expectedOutput || '';

      const res = await executeAPI.runCode({
        problemId: problem?._id,
        code,
        language,
        stdin,
        expectedOutput,
      });

      setExecutionResult(res.data.result || res.data);
    } catch (err) {
      setExecutionResult({
        status: 'Runtime Error',
        stderr: err.response?.data?.message || 'Execution failed. Please sign in and try again.',
        stdout: '',
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSubmitCode = async () => {
    try {
      setIsExecuting(true);
      setSubmissionResult(null);

      const res = await submissionAPI.create({
        problemId: problem._id,
        code,
        language,
      });

      const sub = res.data.submission;
      setSubmissionResult({ ...sub, language });
      setUserSubmissions((prev) => [{ ...sub, language }, ...prev]);
      if (sub?.status === 'Accepted') {
        setIsSolved(true);
        toast.success('Accepted! All test cases passed.');
      } else {
        toast.error(sub?.status || 'Submission failed');
      }
    } catch (err) {
      setSubmissionResult({
        status: 'Runtime Error',
        errorMessage: err.response?.data?.message || 'Submission failed. Please sign in and try again.',
      });
    } finally {
      setIsExecuting(false);
    }
  };

  const handleResetCode = () => {
    if (problem && problem.starterCode) {
      setCode(problem.starterCode[language] || '');
    }
  };

  const toggleBookmark = async () => {
    try {
      const res = await problemAPI.toggleBookmark(problem._id);
      setIsBookmarked(res.data.isBookmarked);
      toast.success(res.data.isBookmarked ? 'Saved to bookmarks' : 'Removed from bookmarks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Please sign in to bookmark problems');
    }
  };

  const handleToggleComplete = async () => {
    try {
      setTogglingComplete(true);
      const res = await problemAPI.toggleComplete(problem._id);
      setIsSolved(res.data.isSolved);
      toast.success(res.data.isSolved ? 'Marked as completed!' : 'Unmarked from completed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Please sign in to mark problems completed');
    } finally {
      setTogglingComplete(false);
    }
  };

  const handleSaveNote = async () => {
    try {
      await noteAPI.save({
        problemId: problem._id,
        content: noteContent,
      });
      setNoteSaved(true);
      setTimeout(() => setNoteSaved(false), 2500);
    } catch (err) {
      console.error('Failed to save note:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!problem) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400">
        Problem not found.
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-4rem)] overflow-hidden">
      
      {/* Top Problem Header Bar */}
      <div className="h-12 border-b border-slate-800 bg-slate-950 px-4 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <Link to="/problems" className="text-slate-400 hover:text-white transition-colors">
            ← Problem List
          </Link>
          <span className="text-slate-700">|</span>
          <span className="font-bold text-white text-sm">
            {problem.problemNumber}. {problem.title}
          </span>
          <span className={`px-2 py-0.5 rounded-full font-semibold ${getDifficultyBadgeClass(problem.difficulty)}`}>
            {problem.difficulty}
          </span>
          {problem.pattern && (
            <span className="text-slate-400 hidden sm:inline-block">
              Pattern: <span className="text-brand-400 font-medium">{problem.pattern.name || problem.pattern}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleComplete}
            disabled={togglingComplete}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold transition-colors disabled:opacity-50 ${
              isSolved
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : 'border-slate-800 text-slate-300 hover:border-emerald-500/40 hover:text-emerald-400'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isSolved ? 'Completed ✓' : 'Mark Completed'}
          </button>

          <button
            onClick={toggleBookmark}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs transition-colors ${
              isBookmarked
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400'
                : 'border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-amber-400' : ''}`} />
            {isBookmarked ? 'Saved' : 'Bookmark'}
          </button>
        </div>
      </div>

      {/* Main Split Body: Left Tabbed Details + Right Monaco Editor */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 min-h-0 overflow-hidden">
        
        {/* LEFT PANEL */}
        <div className="flex flex-col border-r border-slate-800 bg-slate-950 min-h-0 overflow-hidden">
          
          {/* Navigation Tabs */}
          <div className="flex items-center gap-1 px-4 py-2 bg-slate-900/80 border-b border-slate-800 overflow-x-auto text-xs">
            <button
              onClick={() => setActiveLeftTab('description')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeLeftTab === 'description' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Description
            </button>
            <button
              onClick={() => setActiveLeftTab('ai')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeLeftTab === 'ai' ? 'bg-brand-500/20 text-brand-300 font-semibold border border-brand-500/30' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-400" /> AI Tutor & Hints
            </button>
            <button
              onClick={() => setActiveLeftTab('editorial')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeLeftTab === 'editorial' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" /> Editorial
            </button>
            <button
              onClick={() => setActiveLeftTab('submissions')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeLeftTab === 'submissions' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" /> Submissions
            </button>
            <button
              onClick={() => setActiveLeftTab('notes')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors ${
                activeLeftTab === 'notes' ? 'bg-slate-800 text-white font-semibold' : 'text-slate-400 hover:text-white'
              }`}
            >
              <FileText className="w-3.5 h-3.5" /> Notes
            </button>
          </div>

          {/* Left Tab Contents */}
          <div className="flex-1 p-6 overflow-y-auto space-y-6 text-slate-300 text-sm leading-relaxed">
            
            {/* Description Tab */}
            {activeLeftTab === 'description' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white mb-2">{problem.title}</h2>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDifficultyBadgeClass(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                    {problem.pattern && (
                      <span className="px-2 py-0.5 rounded-full text-xs bg-brand-500/10 text-brand-400 border border-brand-500/20 font-medium">
                        {problem.pattern.name || problem.pattern}
                      </span>
                    )}
                  </div>
                  <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {problem.description}
                  </div>
                </div>

                {/* Examples */}
                {problem.examples && problem.examples.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Examples</h3>
                    {problem.examples.map((ex, i) => (
                      <div key={i} className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 font-mono text-xs space-y-1">
                        <p><span className="text-slate-400 font-sans">Input:</span> <span className="text-slate-200">{ex.input}</span></p>
                        <p><span className="text-slate-400 font-sans">Output:</span> <span className="text-emerald-400">{ex.output}</span></p>
                        {ex.explanation && (
                          <p><span className="text-slate-400 font-sans">Explanation:</span> <span className="text-slate-300 font-sans">{ex.explanation}</span></p>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Constraints */}
                {problem.constraints && (
                  <div>
                    <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-2">Constraints</h3>
                    <ul className="list-disc list-inside space-y-1 font-mono text-xs text-slate-400">
                      {Array.isArray(problem.constraints) ? (
                        problem.constraints.map((c, i) => <li key={i}>{c}</li>)
                      ) : (
                        <li>{problem.constraints}</li>
                      )}
                    </ul>
                  </div>
                )}

                {/* Expected Complexity */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs text-slate-400">Time Complexity</p>
                    <p className="text-xs font-mono font-bold text-brand-400 mt-0.5">{problem.timeComplexity || 'O(N)'}</p>
                  </div>
                  <div className="bg-slate-900/60 p-3 rounded-lg border border-slate-800">
                    <p className="text-xs text-slate-400">Space Complexity</p>
                    <p className="text-xs font-mono font-bold text-indigo-400 mt-0.5">{problem.spaceComplexity || 'O(1)'}</p>
                  </div>
                </div>
              </div>
            )}

            {/* AI Tutor Tab */}
            {activeLeftTab === 'ai' && (
              <AITutorDrawer problem={problem} userCode={code} language={language} />
            )}

            {/* Editorial Tab */}
            {activeLeftTab === 'editorial' && (
              <div className="space-y-4">
                <h3 className="text-base font-bold text-white">Editorial & Approach Guide</h3>
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 leading-relaxed whitespace-pre-wrap text-sm text-slate-300">
                  {problem.editorial || 'Editorial explanation is available for this problem.'}
                </div>
              </div>
            )}

            {/* Submissions Tab */}
            {activeLeftTab === 'submissions' && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-white mb-2">Your Submissions</h3>
                {userSubmissions.length > 0 ? (
                  userSubmissions.map((sub, i) => (
                    <div key={i} className="p-3 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                      <div>
                        <span className={`font-semibold ${sub.status === 'Accepted' ? 'text-emerald-400' : 'text-rose-400'}`}>
                          {sub.status}
                        </span>
                        <p className="text-slate-500 font-mono mt-0.5">
                          {sub.language} • {sub.runtime || 40} ms • {sub.memory || 14} MB
                        </p>
                      </div>
                      <span className="text-slate-500">
                        {new Date(sub.createdAt || Date.now()).toLocaleDateString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-xs">No submissions yet for this problem.</p>
                )}
              </div>
            )}

            {/* Personal Notes Tab */}
            {activeLeftTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">Problem Notes</h3>
                  <button
                    onClick={handleSaveNote}
                    className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold"
                  >
                    {noteSaved ? 'Saved! ✓' : 'Save Note'}
                  </button>
                </div>
                <textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder="Record your personal observations, edge cases, or key insights here..."
                  rows={10}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-brand-500 font-mono leading-relaxed"
                />
              </div>
            )}

          </div>
        </div>

        {/* RIGHT PANEL: CODE EDITOR & TESTCASES */}
        <div className="flex flex-col bg-slate-900 min-h-0 overflow-hidden">
          
          {/* Editor Action Bar */}
          <div className="h-12 border-b border-slate-800 bg-slate-950 px-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-200 focus:outline-none focus:border-brand-500"
              >
                <option value="python">Python 3</option>
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
              </select>

              <button
                onClick={handleResetCode}
                title="Reset Starter Code"
                className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-900 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleRunCode}
                disabled={isExecuting}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-200 disabled:opacity-50 transition-colors"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                Run
              </button>
              <button
                onClick={handleSubmitCode}
                disabled={isExecuting}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/20 disabled:opacity-50 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                Submit
              </button>
            </div>
          </div>

          {/* Monaco Editor Component */}
          <div className="flex-1 min-h-[260px] overflow-hidden">
            <CodeEditor
              language={language}
              value={code}
              onChange={(newVal) => setCode(newVal || '')}
              isExecuting={isExecuting}
              height="100%"
            />
          </div>

          {/* Submission Banner Modal (if submission exists) */}
          {submissionResult && (
            <div className="p-3 bg-slate-950 border-t border-slate-800 max-h-56 overflow-y-auto flex-shrink-0">
              <SubmissionResult result={submissionResult} onClose={() => setSubmissionResult(null)} />
            </div>
          )}

          {/* Bottom Test Cases & Console Drawer */}
          <div className="h-56 border-t border-slate-800 bg-slate-950 overflow-hidden flex-shrink-0">
            <TestCasePanel
              testCases={visibleTestCases}
              activeTab={activeTestCaseTab}
              setActiveTab={setActiveTestCaseTab}
              customInput={customInput}
              setCustomInput={setCustomInput}
              useCustomInput={useCustomInput}
              setUseCustomInput={setUseCustomInput}
              executionResult={executionResult}
              isExecuting={isExecuting}
            />
          </div>

        </div>

      </div>
    </div>
  );
};
