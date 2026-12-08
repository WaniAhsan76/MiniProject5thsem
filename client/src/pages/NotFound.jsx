import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ArrowRight } from 'lucide-react';

export const NotFound = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-brand-400 mb-6">
        <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '8s' }} />
      </div>
      <h1 className="text-4xl font-extrabold text-white tracking-tight">404</h1>
      <p className="text-lg font-semibold text-slate-200 mt-2">Page Not Found</p>
      <p className="text-sm text-slate-400 max-w-sm mt-1 mb-8">
        The algorithmic challenge or page you are looking for does not exist in the DSA Hub catalog.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 rounded-xl font-semibold text-white bg-brand-600 hover:bg-brand-500 transition-colors text-sm flex items-center gap-2"
      >
        Return to Home
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
};
