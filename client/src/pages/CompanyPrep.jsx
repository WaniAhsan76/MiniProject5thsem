import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Building2, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import { problemAPI } from '../services/api';
import { ProblemTable } from '../components/problems/ProblemTable';
import { LoadingSpinner } from '../components/common/UIComponents';

export const CompanyPrep = () => {
  const [searchParams] = useSearchParams();
  const [selectedCompany, setSelectedCompany] = useState(searchParams.get('name') || 'Google');
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const companies = [
    { name: 'Google', tags: ['Dynamic Programming', 'Graphs', 'Trie', 'Binary Search'] },
    { name: 'Amazon', tags: ['Two Pointers', 'Sliding Window', 'Trees', 'Heaps'] },
    { name: 'Microsoft', tags: ['Linked Lists', 'Strings', 'DFS/BFS', 'Binary Search'] },
    { name: 'Meta', tags: ['Graphs', 'Strings', 'Trees', 'Prefix Sum'] },
    { name: 'Adobe', tags: ['Arrays', 'Prefix Sum', 'Dynamic Programming', 'Stacks'] },
    { name: 'Flipkart', tags: ['Sorting', 'Greedy', 'Hash Maps', 'Intervals'] },
    { name: 'Apple', tags: ['Arrays', 'Trees', 'Linked Lists', 'Design'] },
    { name: 'TCS', tags: ['Arrays', 'Strings', 'Basic Recursion', 'Math'] },
    { name: 'Infosys', tags: ['Basic Math', 'Arrays', 'Searching', 'Two Pointers'] },
    { name: 'Wipro', tags: ['Conditionals', 'Array Operations', 'String Patterns'] },
    { name: 'Accenture', tags: ['Bit Manipulation', 'Arrays', 'Basic DP'] },
    { name: 'Zoho', tags: ['Matrix Operations', 'Recursion', 'String Manipulation'] },
    { name: 'Bloomberg', tags: ['Hash Maps', 'Heaps', 'Strings', 'Linked Lists'] },
  ];

  const currentCompany =
    companies.find((c) => c.name.toLowerCase() === selectedCompany.toLowerCase()) || companies[0];

  useEffect(() => {
    fetchCompanyProblems();
  }, [selectedCompany]);

  const fetchCompanyProblems = async () => {
    try {
      setLoading(true);
      const res = await problemAPI.getAll({ company: selectedCompany, limit: 100 });
      setProblems(res.data.problems || []);
    } catch (err) {
      console.error('Failed to load company problems:', err);
      setProblems([]);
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
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = p.title?.toLowerCase().includes(q);
        const matchPattern = p.pattern?.name?.toLowerCase().includes(q);
        if (!matchTitle && !matchPattern) return false;
      }
      return true;
    });
  }, [problems, difficultyFilter, statusFilter, searchQuery]);

  const progressPct = counts.total > 0 ? Math.round((counts.solved / counts.total) * 100) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Company-Wise Interview Preparation
        </h1>
        <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
          Target technical interview rounds with real curated problem sets tailored to company-specific hiring standards.
        </p>
      </div>

      {/* Company Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {companies.map((comp) => (
          <button
            key={comp.name}
            onClick={() => {
              setSelectedCompany(comp.name);
              setDifficultyFilter('All');
              setStatusFilter('All');
              setSearchQuery('');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 flex-shrink-0 ${
              selectedCompany.toLowerCase() === comp.name.toLowerCase()
                ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/20'
                : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
            }`}
          >
            <Building2 className="w-3.5 h-3.5" />
            {comp.name}
          </button>
        ))}
      </div>

      {/* Company Deep Dive Card */}
      <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">
              Interview Focus • {counts.total} Curated Questions
            </span>
            <h2 className="text-2xl font-bold text-white mt-1">{currentCompany.name} Technical Questions</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Top questions encountered in screening, online assessment (OA), and on-site algorithmic rounds.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-300 font-semibold">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>
                {counts.solved} / {counts.total} Completed ({progressPct}%)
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

        {/* Highlighted Patterns */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Most Frequently Tested Patterns at {currentCompany.name}
          </h4>
          <div className="flex flex-wrap gap-2">
            {currentCompany.tags.map((tag, idx) => (
              <Link
                key={idx}
                to={`/problems?search=${encodeURIComponent(tag)}`}
                className="px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-medium text-slate-300 hover:border-brand-500 hover:text-brand-400 transition-colors"
              >
                {tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Preparation Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-slate-800">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h5 className="text-xs font-bold text-white">1. Algorithmic Rigor</h5>
            <p className="text-xs text-slate-400">Always analyze edge cases, empty inputs, and integer overflows before coding.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h5 className="text-xs font-bold text-white">2. Complexity Discussion</h5>
            <p className="text-xs text-slate-400">State both Time and Space complexity explicitly using Big-O notation.</p>
          </div>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-1">
            <h5 className="text-xs font-bold text-white">3. Clean Modular Code</h5>
            <p className="text-xs text-slate-400">Write clean variable names and keep helper functions isolated for readability.</p>
          </div>
        </div>
      </div>

      {/* Company Questions Filter & Table */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/60 border border-slate-800 rounded-2xl p-4">
          {/* Difficulty Chips */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: `All (${counts.total})`, value: 'All' },
              { label: `Easy (${counts.easy})`, value: 'Easy' },
              { label: `Medium (${counts.medium})`, value: 'Medium' },
              { label: `Hard (${counts.hard})`, value: 'Hard' },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setDifficultyFilter(tab.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  difficultyFilter === tab.value
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Filter ${currentCompany.name} problems...`}
                className="bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-slate-300 focus:outline-none focus:border-brand-500"
            >
              <option value="All">All Statuses</option>
              <option value="Solved">Completed</option>
              <option value="Unsolved">Not Completed</option>
            </select>
          </div>
        </div>

        {loading ? (
          <div className="min-h-[260px] flex items-center justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : filteredProblems.length > 0 ? (
          <ProblemTable problems={filteredProblems} onToggleComplete={handleToggleComplete} />
        ) : (
          <div className="p-10 text-center bg-slate-900/60 border border-slate-800 rounded-2xl text-slate-400 text-sm space-y-2">
            <p>No {currentCompany.name} questions match your selected filters.</p>
            <button
              onClick={() => {
                setDifficultyFilter('All');
                setStatusFilter('All');
                setSearchQuery('');
              }}
              className="text-brand-400 hover:underline text-xs font-semibold"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
