import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Code2,
  Users,
  Map,
  BookOpen,
  MessageSquare,
  BarChart3,
  ArrowLeft
} from 'lucide-react';

export const AdminLayout = () => {
  const location = useLocation();

  const adminNav = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Problems', path: '/admin/problems', icon: Code2 },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Manage Patterns', path: '/admin/patterns', icon: Map },
    { name: 'Study Plans', path: '/admin/study-plans', icon: BookOpen },
    { name: 'Discussions', path: '/admin/discussions', icon: MessageSquare },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex-1 flex flex-col md:flex-row bg-slate-950 text-slate-100 min-h-[calc(100vh-4rem)]">
      
      {/* Admin Sidebar */}
      <aside className="w-full md:w-64 border-r border-slate-800 bg-slate-900/40 p-4 space-y-4">
        <div className="pb-4 border-b border-slate-800">
          <Link to="/dashboard" className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Student Dashboard
          </Link>
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            Admin Console
          </h2>
        </div>

        <nav className="space-y-1">
          {adminNav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-colors ${
                  isActive(item.path)
                    ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Admin Content Area */}
      <div className="flex-1 p-6 md:p-8 overflow-y-auto">
        <Outlet />
      </div>

    </div>
  );
};
