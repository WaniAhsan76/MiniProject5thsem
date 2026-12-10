import React, { useState, useEffect } from 'react';
import { problemAPI, patternAPI } from '../services/api';
import { ProblemTable } from '../components/problems/ProblemTable';
import { LoadingSpinner, Pagination, EmptyState } from '../components/common/UIComponents';
import { Search, RotateCcw, Code2, CheckCircle2 } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';

export const Problems = () => {
  const [problems, setProblems] = useState([]);
  const [patterns, setPatterns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalProblems, setTotalProblems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [page, setPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();

  // Filters
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [difficulty, setDifficulty] = useState(searchParams.get('difficulty') || '');
  const [patternId, setPatternId] = useState(searchParams.get('pattern') || '');
  const [company, setCompany] = useState(searchParams.get('company') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');

  // Solved & bookmarked tracking IDs
  const [userSolvedIds, setUserSolvedIds] = useState(new Set());
  const [userBookmarkIds, setUserBookmarkIds] = useState(new Set());

  const companies = [
    'Google',
    'Amazon',
    'Microsoft',
    'Meta',
    'Adobe',
    'Flipkart',
    'Apple',
    'TCS',
    'Infosys',
    'Wipro',
    'Accenture',
    'Zoho',
    'Bloomberg',
  ];

  useEffect(() => {
    fetchPatterns();
  }, []);

  useEffect(() => {
    const nextParams = {};
    if (search) nextParams.search = search;
    if (difficulty) nextParams.difficulty = difficulty;
    if (patternId) nextParams.pattern = patternId;
    if (company) nextParams.company = company;
    if (status) nextParams.status = status;
    setSearchParams(nextParams, { replace: true });
    fetchProblems();
  }, [page, difficulty, patternId, company, status]);

  const fetchPatterns = async () => {
    try {
      const res = await patternAPI.getAll();
      const flat =
        res.data.patterns ||
        (res.data.levels || []).flatMap((lvl) => lvl.patterns || []);
      setPatterns(flat);
    } catch (err) {
      console.error('Failed to load patterns:', err);
    }
  };

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const params = {
        page,
        limit: 25,
        search,
        difficulty,
        pattern: patternId,
        company,
        status,
      };

      const res = await problemAPI.getAll(params);
      setProblems(res.data.problems || []);
      setTotalPages(res.data.totalPages || res.data.pages || 1);
      setTotalProblems(res.data.total ?? 0);

      const solvedSet = new Set(res.data.userSolvedIds || []);
      const bookmarkSet = new Set(res.data.userBookmarkIds || []);
      (res.data.problems || []).forEach((p) => {
        if (p.isSolved) solvedSet.add(p._id);
        if (p.isBookmarked) bookmarkSet.add(p._id);
      });
      setUserSolvedIds(solvedSet);
      setUserBookmarkIds(bookmarkSet);
    } catch (err) {
      console.error('Failed to fetch problems:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleComplete = (problemId, isSolvedNow) => {
    setProblems((prev) =>
      prev.map((p) => (p._id === problemId ? { ...p, isSolved: isSolvedNow } : p))
    );
    setUserSolvedIds((prev) => {
      const next = new Set(prev);
      if (isSolvedNow) next.add(problemId);
      else next.delete(problemId);
      return next;
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProblems();
  };

  const handleResetFilters = () => {
    setSearch('');
    setDifficulty('');
    setPatternId('');
    setCompany('');
    setStatus('');
    setPage(1);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">Practice Problems</h1>
          <p className="text-sm text-slate-400 mt-1">
            Master 100+ curated algorithmic challenges organized by pattern, company, and difficulty.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{userSolvedIds.size} Solved</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
            <span>Matching:</span>
            <span className="text-brand-400">{totalProblems}</span>
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search problems by name or tag (e.g. 'Two Sum', 'Subarray')..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-500"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-500 text-sm transition-colors"
          >
            Search
          </button>
        </form>

        {/* Quick Difficulty Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: 'All Levels', value: '', active: 'bg-brand-600 text-white' },
            { label: 'Easy', value: 'Easy', active: 'bg-emerald-600 text-white' },
            { label: 'Medium', value: 'Medium', active: 'bg-amber-600 text-white' },
            { label: 'Hard', value: 'Hard', active: 'bg-rose-600 text-white' },
          ].map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => {
                setDifficulty(pill.value);
                setPage(1);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                difficulty === pill.value
                  ? pill.active
                  : 'bg-slate-950 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Dropdown Filters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="">All Difficulties</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

          <select
            value={patternId}
            onChange={(e) => {
              setPatternId(e.target.value);
              setPage(1);
            }}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-brand-500 truncate"
          >
            <option value="">All DSA Patterns ({patterns.length})</option>
            {patterns.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              setPage(1);
            }}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="">All Companies</option>
            {companies.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => {
              setStatus(e.target.value);
              setPage(1);
            }}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-medium text-slate-300 focus:outline-none focus:border-brand-500"
          >
            <option value="">All Statuses</option>
            <option value="solved">Solved / Completed</option>
            <option value="unsolved">Unsolved</option>
            <option value="bookmarked">Bookmarked</option>
          </select>
        </div>

        {(difficulty || patternId || company || status || search) && (
          <div className="flex justify-end pt-1">
            <button
              onClick={handleResetFilters}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset all filters
            </button>
          </div>
        )}
      </div>

      {/* Problem Table or Empty State */}
      {loading ? (
        <div className="min-h-[400px] flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      ) : problems.length > 0 ? (
        <>
          <ProblemTable
            problems={problems}
            userSolvedIds={userSolvedIds}
            userBookmarkIds={userBookmarkIds}
            onToggleComplete={handleToggleComplete}
          />
          <Pagination page={page} totalPages={totalPages} onPageChange={(p) => setPage(p)} />
        </>
      ) : (
        <EmptyState
          icon={Code2}
          title="No matching problems found"
          description="Try adjusting your search query, difficulty level, or pattern filter."
          action={
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-lg bg-brand-600 text-white text-xs font-semibold"
            >
              Clear All Filters
            </button>
          }
        />
      )}
    </div>
  );
};
