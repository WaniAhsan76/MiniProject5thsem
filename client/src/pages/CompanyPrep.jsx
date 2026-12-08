import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Building2, ArrowRight, CheckCircle2, Search, ExternalLink } from 'lucide-react';

export const CompanyPrep = () => {
  const [searchParams] = useSearchParams();
  const [selectedCompany, setSelectedCompany] = useState(searchParams.get('name') || 'Google');

  const companies = [
    { name: 'Google', tags: ['Dynamic Programming', 'Graphs', 'Trie', 'Binary Search'], count: 18 },
    { name: 'Amazon', tags: ['Two Pointers', 'Sliding Window', 'Trees', 'Heaps'], count: 24 },
    { name: 'Microsoft', tags: ['Linked Lists', 'Strings', 'DFS/BFS', 'Binary Search'], count: 19 },
    { name: 'Adobe', tags: ['Arrays', 'Prefix Sum', 'Dynamic Programming', 'Stacks'], count: 15 },
    { name: 'Flipkart', tags: ['Sorting', 'Greedy', 'Hash Maps', 'Intervals'], count: 14 },
    { name: 'TCS', tags: ['Arrays', 'Strings', 'Basic Recursion', 'Math'], count: 20 },
    { name: 'Infosys', tags: ['Basic Math', 'Arrays', 'Searching', 'Two Pointers'], count: 18 },
    { name: 'Wipro', tags: ['Conditionals', 'Array Operations', 'String Patterns'], count: 16 },
    { name: 'Accenture', tags: ['Bit Manipulation', 'Arrays', 'Basic DP'], count: 15 },
    { name: 'Zoho', tags: ['Matrix Operations', 'Recursion', 'String Manipulation'], count: 14 },
  ];

  const currentCompany = companies.find((c) => c.name.toLowerCase() === selectedCompany.toLowerCase()) || companies[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
          Company-Wise Interview Preparation
        </h1>
        <p className="mt-2 text-slate-400 text-sm sm:text-base leading-relaxed">
          Target technical interview rounds with curated problem sets tailored to company-specific hiring standards.
        </p>
      </div>

      {/* Company Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {companies.map((comp) => (
          <button
            key={comp.name}
            onClick={() => setSelectedCompany(comp.name)}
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
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-wider">Interview Focus</span>
            <h2 className="text-2xl font-bold text-white mt-1">{currentCompany.name} Technical Questions</h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Top questions encountered in screening, online assessment (OA), and on-site algorithmic rounds.
            </p>
          </div>

          <Link
            to={`/problems?company=${currentCompany.name}`}
            className="px-5 py-2.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-500 text-xs flex items-center gap-2 transition-all flex-shrink-0"
          >
            Solve All {currentCompany.name} Problems
            <ArrowRight className="w-4 h-4" />
          </Link>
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

    </div>
  );
};
