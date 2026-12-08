import React, { useState, useEffect } from 'react';
import { bookmarkAPI } from '../services/api';
import { ProblemTable } from '../components/problems/ProblemTable';
import { LoadingSpinner, EmptyState } from '../components/common/UIComponents';
import { Bookmark, Code2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookmarks();
  }, []);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const res = await bookmarkAPI.getAll();
      const list = (res.data.bookmarks || []).map((b) => b.problem).filter(Boolean);
      setBookmarks(list);
    } catch (err) {
      console.error('Failed to load bookmarks:', err);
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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <Bookmark className="w-7 h-7 text-amber-400" /> Saved Problems
        </h1>
        <p className="text-sm text-slate-400 mt-1">Review questions you have bookmarked for later practice.</p>
      </div>

      {bookmarks.length > 0 ? (
        <ProblemTable problems={bookmarks} userBookmarkIds={new Set(bookmarks.map((b) => b._id))} />
      ) : (
        <EmptyState
          title="No bookmarked problems yet"
          description="Click the bookmark icon on any problem in the problem library to save it here for rapid review."
          icon={Bookmark}
          action={
            <Link to="/problems" className="px-4 py-2 bg-brand-600 hover:bg-brand-500 text-white rounded-lg text-xs font-semibold">
              Browse Problems
            </Link>
          }
        />
      )}
    </div>
  );
};
