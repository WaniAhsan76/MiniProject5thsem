import React, { useState, useEffect } from 'react';
import { discussionAPI } from '../../services/api';
import { LoadingSpinner } from '../../components/common/UIComponents';
import { MessageSquare, Trash2, Heart } from 'lucide-react';

export const ManageDiscussions = () => {
  const [discussions, setDiscussions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDiscussions();
  }, []);

  const fetchDiscussions = async () => {
    try {
      setLoading(true);
      const res = await discussionAPI.getAll({ limit: 50 });
      setDiscussions(res.data.discussions || []);
    } catch (err) {
      console.error('Failed to load discussions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this discussion thread?')) return;
    try {
      await discussionAPI.delete(id);
      setDiscussions((prev) => prev.filter((d) => d._id !== id));
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[50vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Community Discussions & Moderation</h1>
        <p className="text-xs text-slate-400 mt-1">Review community questions, comments, and problem discussions.</p>
      </div>

      <div className="space-y-3">
        {discussions.length > 0 ? (
          discussions.map((d) => (
            <div
              key={d._id}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white">{d.title}</h4>
                <p className="text-xs text-slate-300 line-clamp-2">{d.content}</p>
                <div className="flex items-center gap-3 text-[11px] text-slate-500 pt-1">
                  <span>Author: {d.user?.name || 'Community Member'}</span>
                  <span>Problem: {d.problem?.title || 'General'}</span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-3 h-3 text-rose-500" /> {d.likes?.length || 0}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleDelete(d._id)}
                className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors flex-shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-400 text-xs bg-slate-900/40 border border-slate-800 rounded-xl">
            No active discussions found. Community conversations will appear here.
          </div>
        )}
      </div>
    </div>
  );
};
