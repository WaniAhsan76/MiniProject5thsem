import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { patternAPI } from '../services/api';
import { LoadingSpinner } from '../components/common/UIComponents';
import { Map, ChevronRight, CheckCircle2, BookOpen, Layers, Award, Sparkles } from 'lucide-react';

export const Roadmap = () => {
  const [patterns, setPatterns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRoadmap();
  }, []);

  const fetchRoadmap = async () => {
    try {
      setLoading(true);
      const res = await patternAPI.getAll();
      setPatterns(res.data.patterns || []);
    } catch (err) {
      console.error('Failed to load roadmap:', err);
    } finally {
      setLoading(false);
    }
  };

  const levels = [
    {
      levelNumber: 1,
      title: 'Level 1: DSA Fundamentals',
      subtitle: 'Build an ironclad base in time complexity, arrays, strings, basic math, and recursion.',
      color: 'from-emerald-600 to-teal-600',
    },
    {
      levelNumber: 2,
      title: 'Level 2: Important Problem-Solving Patterns',
      subtitle: 'Two Pointers, Sliding Window, Binary Search, Prefix Sums, and Fast & Slow Pointers.',
      color: 'from-brand-600 to-blue-600',
    },
    {
      levelNumber: 3,
      title: 'Level 3: Advanced Patterns & Data Structures',
      subtitle: 'Monotonic Stacks, Queues, Trees, BSTs, Heaps, Intervals, and Greedy Heuristics.',
      color: 'from-indigo-600 to-purple-600',
    },
    {
      levelNumber: 4,
      title: 'Level 4: Advanced Algorithms & Dynamic Programming',
      subtitle: 'Graphs, BFS/DFS, Topological Sort, Union-Find, 1D/2D DP, and Segment Trees.',
      color: 'from-purple-600 to-rose-600',
    },
  ];

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* Roadmap Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold mb-3">
          <Map className="w-4 h-4" /> 35 Essential Algorithmic Patterns
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          The Ultimate DSA Roadmap
        </h1>
        <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
          Master interview problem-solving systematically through progressive difficulty levels. Each pattern contains concept lectures, algorithmic templates, and curated practice questions.
        </p>
      </div>

      {/* Levels Mapping */}
      <div className="space-y-10">
        {levels.map((lvl) => {
          const levelPatterns = patterns.filter((p) => p.level === lvl.levelNumber);

          return (
            <div key={lvl.levelNumber} className="space-y-4">
              
              {/* Level Section Heading */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-800 gap-2">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full bg-gradient-to-r ${lvl.color}`} />
                    {lvl.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 mt-0.5">{lvl.subtitle}</p>
                </div>
                <span className="text-xs font-mono font-medium text-slate-400">
                  {levelPatterns.length} Patterns
                </span>
              </div>

              {/* Grid of Patterns */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {levelPatterns.map((pat) => (
                  <Link
                    key={pat._id}
                    to={`/roadmap/${pat.slug || pat._id}`}
                    className="p-5 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-brand-500/40 hover:bg-slate-900 transition-all flex flex-col justify-between group shadow-lg"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono font-semibold text-brand-400">
                          #{pat.patternNumber || pat.order || '1'}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700">
                          {pat.problemCount || 3} Questions
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                        {pat.name}
                      </h3>
                      <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {pat.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-brand-400 font-medium">
                      <span>Learn pattern & dry runs</span>
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
