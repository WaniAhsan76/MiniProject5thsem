import React, { useState, useEffect } from 'react';
import { adminAPI, problemAPI } from '../../services/api';
import { LoadingSpinner, Modal } from '../../components/common/UIComponents';
import { Plus, Trash2, Edit, Code2, CheckCircle2 } from 'lucide-react';
import { getDifficultyBadgeClass } from '../../utils/helpers';

export const ManageProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    title: '',
    difficulty: 'Easy',
    pattern: '',
    description: '',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
  });

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const res = await problemAPI.getAll({ limit: 100 });
      setProblems(res.data.problems || []);
    } catch (err) {
      console.error('Failed to load problems:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createProblem(form);
      setModalOpen(false);
      fetchProblems();
    } catch (err) {
      console.error('Create problem error:', err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this problem?')) return;
    try {
      await adminAPI.deleteProblem(id);
      setProblems((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error('Delete problem error:', err);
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Practice Problems</h1>
          <p className="text-xs text-slate-400 mt-1">Review, create, update, or remove challenges from the catalog.</p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-semibold flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Add Problem
        </button>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950 text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 w-14">#</th>
              <th className="py-3 px-4">Title</th>
              <th className="py-3 px-4">Difficulty</th>
              <th className="py-3 px-4">Pattern</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {problems.map((p) => (
              <tr key={p._id} className="hover:bg-slate-800/40">
                <td className="py-3 px-4 font-mono text-slate-400">{p.problemNumber}</td>
                <td className="py-3 px-4 font-semibold text-white">{p.title}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded-full font-semibold ${getDifficultyBadgeClass(p.difficulty)}`}>
                    {p.difficulty}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-400">{p.pattern?.name || p.pattern || 'General'}</td>
                <td className="py-3 px-4 text-right">
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Create Coding Problem">
        <form onSubmit={handleCreate} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Problem Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
            />
          </div>
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm({ ...form, difficulty: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-slate-300 font-semibold mb-1">Description</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-white"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2.5 bg-brand-600 hover:bg-brand-500 font-semibold text-white rounded-lg"
          >
            Save Problem
          </button>
        </form>
      </Modal>
    </div>
  );
};
