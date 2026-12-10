import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Bookmark, Circle } from 'lucide-react';
import { getDifficultyBadgeClass } from '../../utils/helpers';
import { bookmarkAPI, problemAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';

const EMPTY_ARRAY = [];
const EMPTY_SET = new Set();

export const ProblemTable = ({
  problems = EMPTY_ARRAY,
  userSolvedIds = EMPTY_SET,
  userBookmarkIds = EMPTY_SET,
  onToggleComplete,
}) => {
  const { isAuthenticated } = useAuth();
  const [bookmarkedSet, setBookmarkedSet] = useState(() => new Set(userBookmarkIds));
  const [solvedSet, setSolvedSet] = useState(() => new Set(userSolvedIds));
  const [togglingId, setTogglingId] = useState(null);

  useEffect(() => {
    const nextSolved = new Set(userSolvedIds);
    const nextBookmarked = new Set(userBookmarkIds);
    problems.forEach((p) => {
      if (p.isSolved) nextSolved.add(p._id);
      if (p.isBookmarked) nextBookmarked.add(p._id);
    });
    setSolvedSet(nextSolved);
    setBookmarkedSet(nextBookmarked);
  }, [problems, userSolvedIds, userBookmarkIds]);

  const handleToggleComplete = async (e, prob) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please sign in to mark problems as completed');
      return;
    }

    try {
      setTogglingId(prob._id);
      const res = await problemAPI.toggleComplete(prob._id);
      const isSolvedNow = res.data.isSolved;

      setSolvedSet((prev) => {
        const updated = new Set(prev);
        if (isSolvedNow) updated.add(prob._id);
        else updated.delete(prob._id);
        return updated;
      });

      toast.success(isSolvedNow ? `Completed "${prob.title}"!` : `Unmarked "${prob.title}"`);
      if (onToggleComplete) {
        onToggleComplete(prob._id, isSolvedNow, res.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update completion status');
    } finally {
      setTogglingId(null);
    }
  };

  const toggleBookmark = async (e, problemId) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please sign in to bookmark problems');
      return;
    }

    try {
      const res = await bookmarkAPI.add({ problemId });
      const isSaved = res.data?.isBookmarked ?? !bookmarkedSet.has(problemId);
      setBookmarkedSet((prev) => {
        const updated = new Set(prev);
        if (isSaved) updated.add(problemId);
        else updated.delete(problemId);
        return updated;
      });
      toast.success(isSaved ? 'Saved to bookmarks' : 'Removed from bookmarks');
    } catch (err) {
      toast.error('Could not update bookmark');
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/60 shadow-xl">
      <table className="w-full text-left border-collapse text-sm">
        <thead>
          <tr className="border-b border-slate-800 bg-slate-950/80 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <th className="py-3.5 px-4 w-16 text-center">Done</th>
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
            const isSolved = solvedSet.has(prob._id) || prob.isSolved;
            const isBookmarked = bookmarkedSet.has(prob._id) || prob.isBookmarked;
            const tags = prob.companyTags || prob.companies || [];

            return (
              <tr
                key={prob._id}
                className={`hover:bg-slate-800/40 transition-colors group ${
                  isSolved ? 'bg-emerald-500/[0.03]' : ''
                }`}
              >
                <td className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={(e) => handleToggleComplete(e, prob)}
                    disabled={togglingId === prob._id}
                    title={isSolved ? 'Mark as incomplete' : 'Mark as completed'}
                    className="p-1 rounded-full hover:bg-slate-800 transition-colors inline-flex items-center justify-center disabled:opacity-50"
                  >
                    {isSolved ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-600 group-hover:text-emerald-400/70 transition-colors" />
                    )}
                  </button>
                </td>

                <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">
                  {prob.problemNumber}
                </td>

                <td className="py-3.5 px-6">
                  <Link
                    to={`/problems/${prob.slug || prob._id}`}
                    className="font-medium text-slate-200 group-hover:text-brand-400 transition-colors flex flex-wrap items-center gap-2"
                  >
                    <span className={isSolved ? 'text-emerald-300 font-semibold' : ''}>
                      {prob.title}
                    </span>
                    {tags.slice(0, 2).map((comp, idx) => (
                      <span
                        key={idx}
                        className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] bg-slate-800 text-slate-400 border border-slate-700/80"
                      >
                        {comp}
                      </span>
                    ))}
                  </Link>
                </td>

                <td className="py-3.5 px-4 text-slate-400 text-xs">
                  {prob.pattern?.name || (typeof prob.pattern === 'string' ? prob.pattern : 'General')}
                </td>

                <td className="py-3.5 px-4">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${getDifficultyBadgeClass(
                      prob.difficulty
                    )}`}
                  >
                    {prob.difficulty}
                  </span>
                </td>

                <td className="py-3.5 px-4 text-slate-400 text-xs font-mono">
                  {prob.acceptanceRate ? `${Number(prob.acceptanceRate).toFixed(1)}%` : '54.2%'}
                </td>

                <td className="py-3.5 px-4 text-center">
                  <button
                    type="button"
                    onClick={(e) => toggleBookmark(e, prob._id)}
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark problem'}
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
