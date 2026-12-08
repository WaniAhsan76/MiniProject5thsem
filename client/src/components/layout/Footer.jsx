import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">DSA Hub</span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Master Data Structures & Algorithms through a structured, pattern-wise roadmap. Ace technical interviews at top tech companies.
            </p>
            <div className="flex items-center gap-3 text-slate-400">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Learn & Practice</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">DSA Roadmap</Link>
              </li>
              <li>
                <Link to="/problems" className="hover:text-brand-400 transition-colors">Problem Library</Link>
              </li>
              <li>
                <Link to="/study-plans" className="hover:text-brand-400 transition-colors">Study Plans</Link>
              </li>
              <li>
                <Link to="/companies" className="hover:text-brand-400 transition-colors">Company Interview Sets</Link>
              </li>
              <li>
                <Link to="/leaderboard" className="hover:text-brand-400 transition-colors">Leaderboard</Link>
              </li>
            </ul>
          </div>

          {/* Patterns */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Core Patterns</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">Two Pointers</Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">Sliding Window</Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">Binary Search</Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">Dynamic Programming</Link>
              </li>
              <li>
                <Link to="/roadmap" className="hover:text-brand-400 transition-colors">Graph Traversal</Link>
              </li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <Link to="/dashboard" className="hover:text-brand-400 transition-colors">Student Dashboard</Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-brand-400 transition-colors">Sign In</Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-brand-400 transition-colors">Create Free Account</Link>
              </li>
              <li>
                <span className="text-xs px-2 py-0.5 rounded bg-brand-500/10 text-brand-400 border border-brand-500/20">
                  Version 2.0 Production Ready
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} DSA Hub. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for engineers mastering algorithms.
          </p>
        </div>
      </div>
    </footer>
  );
};
