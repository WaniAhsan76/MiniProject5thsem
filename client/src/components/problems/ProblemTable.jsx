import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Bookmark, ExternalLink, Code2, Tag } from 'lucide-react';
import { getDifficultyBadgeClass } from '../../utils/helpers';
import { bookmarkAPI } from '../../services/api';

export const ProblemTable = ({ problems = [], userSolvedIds = new Set(), userBookmarkIds = new Set() }) => {
  const [bookmarkedSet, setBookmarkedSet] = useState(userBookmarkIds);

  const toggleBookmark = async (e, problemId) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      if (bookmarkedSet.has(problemId)) {
        await bookmarkAPI.remove(problemId);
        const updated = new Set(bookmarkedSet);
        updated.delete(problemId);
        setBookmarkedSet(updated);
      } else {
        await bookmarkAPI.add({ problemId });
        const updated = new Set(bookmarkedSet);
        updated.add(problemId);
        setBookmarkedSet(updated);
      }
    } catch (err) {
      console.error('Bookmark error:', err);
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 shadow-xl">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <th className="py-3.5 px-4 w-12 text-center">Status</th>
            <th className="py-3.5 px-4 w-16">#</th>
            <th className="py-3.5 px-6">Title</th>
            <th className="py-3.5 px-4">Pattern</th>
            <th className="py-3.5 px-4">Difficulty</th>
            <th className="py-3.5 px-4">Acceptance</th>
            <th className="py-3.5 px-4 text-center">Save</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60 font-sans">
          {problems.map((prob) => {
            const isSolved = userSolvedIds.has(prob._id);
            const isBookmarked = bookmarkedSet.has(prob._id);

            return (
              <tr
                key={prob._id}
                className="hover:bg-slate-800/40 transition-colors group cursor-pointer"
              >
                <td className="py-3.5 px-4 text-center">
                  {isSolved ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 mx-auto" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-slate-700 mx-auto group-hover:border-slate-500" />
                  )}
                </td>

                <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">
                  {prob.problemNumber}
                </td>

                <td className="py-3.5 px-6">
                  <Link
                    to={`/problems/${prob.slug || prob._id}`}
                    className="font-medium text-slate-200 group-hover:text-brand-400 transition-colors flex items-center gap-2"
                  >
                    <span>{prob.title}</span>
                    {prob.companies && prob.companies.length > 0 && (
                      <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700/80">
                        {prob.companies[0]}
                      </span>
                    )}
                  </Link>
                </td>

                <td className="py-3.5 px-4 text-slate-400 text-xs">
                  {prob.pattern?.name || prob.pattern || 'General'}
                </td>

                <td className="py-3.5 px-4">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDifficultyBadgeClass(prob.difficulty)}`}>
                    {prob.difficulty}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-slate-400 text-xs font-mono">
                  {prob.acceptanceRate ? `${prob.acceptanceRate.toFixed(1)}%` : '54.2%'}
                </td>

                <td className="py-3.5 px-4 text-center">
                  <button
                    onClick={(e) => toggleBookmark(e, prob._id)}
                    className="p-1 text-slate-500 hover:text-amber-400 transition-colors"
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400 text-amber-400' : ''}`} />
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
