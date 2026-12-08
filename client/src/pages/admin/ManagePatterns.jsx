import React, { useState, useEffect } from 'react';
import { patternAPI } from '../../services/api';
import { LoadingSpinner } from '../../components/common/UIComponents';
import { Map, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ManagePatterns = () => {
  const [patterns, setPatterns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPatterns();
  }, []);

  const fetchPatterns = async () => {
    try {
      setLoading(true);
      const res = await patternAPI.getAll();
      setPatterns(res.data.patterns || []);
    } catch (err) {
      console.error('Failed to load patterns:', err);
    } finally {
      setLoading(false);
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
        <h1 className="text-2xl font-bold text-white">DSA Roadmap Patterns</h1>
        <p className="text-xs text-slate-400 mt-1">Review the 35 algorithmic patterns across Level 1 to Level 4.</p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden shadow-xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-800 bg-slate-950 text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-4 w-14">#</th>
              <th className="py-3 px-4">Pattern Name</th>
              <th className="py-3 px-4">Level</th>
              <th className="py-3 px-4">Slug</th>
              <th className="py-3 px-4 text-right">View</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {patterns.map((p) => (
              <tr key={p._id} className="hover:bg-slate-800/40">
                <td className="py-3 px-4 font-mono text-slate-400">{p.patternNumber || p.order}</td>
                <td className="py-3 px-4 font-semibold text-white">{p.name}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 font-semibold">
                    Level {p.level}
                  </span>
                </td>
                <td className="py-3 px-4 font-mono text-slate-400">{p.slug}</td>
                <td className="py-3 px-4 text-right">
                  <Link
                    to={`/roadmap/${p.slug || p._id}`}
                    className="text-brand-400 hover:underline font-semibold inline-flex items-center gap-1"
                  >
                    Details <ExternalLink className="w-3 h-3" />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
