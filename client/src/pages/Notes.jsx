import React, { useState, useEffect } from 'react';
import { noteAPI } from '../services/api';
import { LoadingSpinner, EmptyState } from '../components/common/UIComponents';
import { FileText, Trash2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const res = await noteAPI.getAll();
      setNotes(res.data.notes || []);
    } catch (err) {
      console.error('Failed to load notes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (noteId) => {
    try {
      await noteAPI.delete(noteId);
      setNotes((prev) => prev.filter((n) => n._id !== noteId));
    } catch (err) {
      console.error('Delete note failed:', err);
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <FileText className="w-7 h-7 text-indigo-400" /> My Personal Problem Notes
        </h1>
        <p className="text-sm text-slate-400 mt-1">Review your personal observations, edge case memos, and custom takeaways.</p>
      </div>

      {notes.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div
              key={note._id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-3">
                  <h4 className="text-sm font-bold text-white truncate">
                    {note.problem?.title || 'Coding Problem Note'}
                  </h4>
                  <button
                    onClick={() => handleDelete(note._id)}
                    className="text-slate-500 hover:text-rose-400 p-1 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-slate-300 font-mono whitespace-pre-wrap leading-relaxed line-clamp-6">
                  {note.content}
                </p>
              </div>

              {note.problem && (
                <div className="mt-4 pt-3 border-t border-slate-800/80 flex justify-end">
                  <Link
                    to={`/problems/${note.problem.slug || note.problem._id}`}
                    className="text-xs font-semibold text-brand-400 hover:underline flex items-center gap-1"
                  >
                    Open Problem <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No notes recorded yet"
          description="Open any problem in the coding workspace and click the 'Notes' tab to jot down tricky edge cases and insights."
          icon={FileText}
        />
      )}
    </div>
  );
};
