import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Code2,
  Sparkles,
  Map,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Play,
  Terminal,
  Cpu,
  Layers,
  Zap,
  Users,
  ChevronDown,
  Building2,
  BookOpen,
  Award,
  ShieldCheck
} from 'lucide-react';

export const Landing = () => {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const corePatterns = [
    { name: 'Two Pointers', desc: 'Opposite or same-direction pointer movements for sorted arrays & palindromes.', problems: '12 Problems' },
    { name: 'Sliding Window', desc: 'Maintain contiguous subarrays to find maximum, minimum, or target sums in O(N).', problems: '10 Problems' },
    { name: 'Binary Search', desc: 'Logarithmic search space reduction for rotated, sorted arrays and optimization answers.', problems: '14 Problems' },
    { name: 'Fast & Slow Pointers', desc: 'Cycle detection in linked lists and middle node extraction without extra space.', problems: '8 Problems' },
    { name: 'Monotonic Stack', desc: 'Next greater element, daily temperatures, and stock span problems in linear time.', problems: '9 Problems' },
    { name: 'Dynamic Programming', desc: 'Subproblem memoization and bottom-up tabulation for complex combinatorial challenges.', problems: '22 Problems' },
  ];

  const faqs = [
    {
      q: 'How is DSA Hub different from LeetCode or NeetCode?',
      a: 'DSA Hub organizes all problems strictly by 35 fundamental algorithmic patterns across 4 structured levels. Instead of solving random problems, you master the underlying mental model first, complete with visual dry-runs, progressive hints, and curated company roadmaps.',
    },
    {
      q: 'Do I need to pay for an account or problem solutions?',
      a: 'No! DSA Hub provides full access to all 35 pattern guides, 100+ coding challenges,starter code in 4 languages, and community discussions completely free.',
    },
    {
      q: 'Which programming languages are supported in the code editor?',
      a: 'DSA Hub features built-in multi-language execution for Python, Java, C++, and JavaScript powered by Judge0 execution engines.',
    },
    {
      q: 'How does the AI DSA Tutor work?',
      a: 'The AI assistant gives 3-tier progressive hints: conceptual direction first, then approach & algorithmic pattern, and finally detailed pseudocode—ensuring you build problem-solving muscles without having solutions immediately spoiled.',
    },
  ];

  return (
    <div className="flex flex-col bg-slate-950 text-slate-100 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 border-b border-slate-800/80 bg-gradient-to-b from-slate-900/60 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/30 text-brand-400 text-xs font-semibold mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Introducing Pattern-Wise DSA Mastery 2.0</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl mx-auto leading-[1.15]">
            Master DSA.{' '}
            <span className="bg-gradient-to-r from-brand-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
              One Pattern at a Time.
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Stop grinding random questions. Learn the 35 essential algorithmic patterns that unlock 95% of top tech interview problems.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/roadmap"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-500/25 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              Start Learning Free
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/problems"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white flex items-center justify-center gap-2 transition-all"
            >
              <Code2 className="w-5 h-5 text-brand-400" />
              Explore 100+ Problems
            </Link>
          </div>

          {/* Code IDE Showcase Preview Card */}
          <div className="mt-16 max-w-4xl mx-auto rounded-2xl border border-slate-800 bg-slate-900/90 shadow-2xl overflow-hidden text-left">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                <span className="ml-2 text-xs font-mono text-slate-400">two_sum_pattern.py — DSA Hub Live Workspace</span>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                Passing 100% Tests
              </span>
            </div>
            <div className="p-6 font-mono text-sm leading-relaxed text-slate-300 bg-slate-950/60 overflow-x-auto">
              <p className="text-slate-500"># Pattern: Hash Map Complement Lookup (O(N) Time, O(N) Space)</p>
              <p><span className="text-indigo-400">def</span> <span className="text-brand-400">twoSum</span>(nums: list[int], target: int) -&gt; list[int]:</p>
              <p className="pl-6 text-slate-400">seen = {}</p>
              <p className="pl-6 text-slate-400"><span className="text-indigo-400">for</span> i, val <span className="text-indigo-400">in</span> enumerate(nums):</p>
              <p className="pl-12 text-slate-400">complement = target - val</p>
              <p className="pl-12 text-slate-400"><span className="text-indigo-400">if</span> complement <span className="text-indigo-400">in</span> seen:</p>
              <p className="pl-18 text-emerald-400"><span className="text-indigo-400">return</span> [seen[complement], i]</p>
              <p className="pl-12 text-slate-400">seen[val] = i</p>
              <p className="pl-6 text-slate-400"><span className="text-indigo-400">return</span> []</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHY DSA HUB? */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-3">Why DSA Hub</h2>
            <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Designed for Retention, Not Memorization
            </h3>
            <p className="mt-3 text-slate-400 text-sm sm:text-base">
              Traditional coding platforms throw hundreds of disconnected problems at you. DSA Hub provides systematic mental scaffolding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl shadow-lg relative group hover:border-brand-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mb-6">
                <Map className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">35 Structured Patterns</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Organized from Fundamental Arrays & Two Pointers up to 2D Dynamic Programming and Advanced Graph Algorithms.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl shadow-lg relative group hover:border-indigo-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">3-Tier AI Hints</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Stuck on a tricky edge case? Get directional conceptual nudges and pseudocode without spoiling the full code.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-800 p-8 rounded-2xl shadow-lg relative group hover:border-amber-500/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 mb-6">
                <Trophy className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Gamified Placement Prep</h4>
              <p className="text-sm text-slate-400 leading-relaxed">
                Track streaks, unlock 15 achievement badges, conquer 30/60/90-day study roadmaps, and target FAANG interview sets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PATTERN-BY-PATTERN SHOWCASE */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <h2 className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-2">Pattern System</h2>
              <h3 className="text-3xl font-bold text-white">Featured DSA Patterns</h3>
            </div>
            <Link to="/roadmap" className="text-sm font-semibold text-brand-400 hover:text-brand-300 mt-4 md:mt-0 flex items-center gap-1">
              View all 35 roadmap patterns <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {corePatterns.map((pat, idx) => (
              <div key={idx} className="bg-slate-900/80 border border-slate-800 p-6 rounded-2xl hover:border-brand-500/40 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-base font-bold text-white">{pat.name}</h4>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 font-medium">
                    {pat.problems}
                  </span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed mb-4">{pat.desc}</p>
                <Link
                  to="/roadmap"
                  className="text-xs font-semibold text-slate-300 hover:text-brand-400 flex items-center gap-1"
                >
                  Learn concept & view problems <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. COMPANY INTERVIEW PREPARATION */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-3">Placements & Hiring</h2>
          <h3 className="text-3xl font-bold text-white mb-4">Targeted Company Interview Sets</h3>
          <p className="text-sm text-slate-400 max-w-xl mx-auto mb-10">
            Practice handpicked questions frequently asked during campus hiring and experienced technical interviews.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 max-w-3xl mx-auto">
            {['Google', 'Amazon', 'Microsoft', 'Adobe', 'Flipkart', 'TCS', 'Infosys', 'Accenture', 'Wipro', 'Zoho'].map((comp, i) => (
              <Link
                key={i}
                to={`/companies?name=${comp}`}
                className="px-5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-brand-500/40 text-slate-300 hover:text-white text-sm font-semibold transition-all shadow-md flex items-center gap-2"
              >
                <Building2 className="w-4 h-4 text-brand-400" />
                {comp}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MULTI-LANGUAGE CODE EXECUTION */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold text-brand-400 uppercase tracking-widest">Built-In Compiler</span>
              <h3 className="text-3xl font-bold text-white mt-2 mb-4">
                Code in Your Favorite Language
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">
                DSA Hub integrates Judge0 multi-language execution so you can practice seamlessly in Python, Java, C++, or JavaScript. Run custom test cases with sub-second feedback and comprehensive error diagnostics.
              </p>
              <div className="space-y-3">
                {['Real-time syntax highlighting with Monaco Editor', 'Instant testcase validation with memory and time benchmarks', 'Hidden test cases evaluation for production interview readiness'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                <span className="text-2xl font-bold text-amber-400">Python 3</span>
                <p className="text-xs text-slate-400 mt-2">Clean syntax, optimal for speed in interviews</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                <span className="text-2xl font-bold text-orange-400">Java</span>
                <p className="text-xs text-slate-400 mt-2">Enterprise standard with strict typing</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                <span className="text-2xl font-bold text-cyan-400">C++</span>
                <p className="text-xs text-slate-400 mt-2">Ultra-fast execution with rich STL support</p>
              </div>
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 text-center">
                <span className="text-2xl font-bold text-yellow-300">JavaScript</span>
                <p className="text-xs text-slate-400 mt-2">Ideal for frontend and fullstack engineers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION */}
      <section className="py-20 border-b border-slate-800/80 bg-slate-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-2">Got Questions?</h2>
            <h3 className="text-3xl font-bold text-white">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 overflow-hidden transition-all"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between p-5 text-left text-sm font-semibold text-white hover:text-brand-400 transition-colors"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180 text-brand-400' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOTTOM CTA */}
      <section className="py-24 bg-gradient-to-t from-slate-900/80 via-slate-950 to-slate-950 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Ready to Crack Your Next Technical Interview?
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Join thousands of aspiring developers learning Data Structures and Algorithms the right way.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/register"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-brand-600 to-indigo-600 hover:from-brand-500 hover:to-indigo-500 shadow-xl shadow-brand-500/25 transition-all"
            >
              Get Started Free
            </Link>
            <Link
              to="/roadmap"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all"
            >
              Explore Full Roadmap
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
