import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { Layout } from './components/layout/Layout';
import { ProtectedRoute, AdminRoute } from './components/common/RouteGuards';

// Public Pages
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { NotFound } from './pages/NotFound';

// Core Learning & Practice Pages
import { Roadmap } from './pages/Roadmap';
import { PatternDetail } from './pages/PatternDetail';
import { Problems } from './pages/Problems';
import { ProblemDetail } from './pages/ProblemDetail';
import { StudyPlans } from './pages/StudyPlans';
import { StudyPlanDetail } from './pages/StudyPlanDetail';
import { CompanyPrep } from './pages/CompanyPrep';
import { Leaderboard } from './pages/Leaderboard';

// Protected Student Pages
import { Dashboard } from './pages/Dashboard';
import { Profile } from './pages/Profile';
import { Bookmarks } from './pages/Bookmarks';
import { Notes } from './pages/Notes';

// Admin Pages
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageProblems } from './pages/admin/ManageProblems';
import { ManageUsers } from './pages/admin/ManageUsers';
import { ManagePatterns } from './pages/admin/ManagePatterns';
import { ManageStudyPlans } from './pages/admin/ManageStudyPlans';
import { ManageDiscussions } from './pages/admin/ManageDiscussions';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Toaster position="bottom-right" toastOptions={{ style: { background: '#0f172a', color: '#f8fafc', border: '1px solid #1e293b' } }} />
        <BrowserRouter>
          <Routes>
            {/* Main Application Layout with Navbar & Footer */}
            <Route path="/" element={<Layout />}>
              {/* Public Routes */}
              <Route index element={<Landing />} />
              <Route path="login" element={<Login />} />
              <Route path="register" element={<Register />} />
              <Route path="forgot-password" element={<ForgotPassword />} />
              
              <Route path="roadmap" element={<Roadmap />} />
              <Route path="roadmap/:id" element={<PatternDetail />} />
              <Route path="problems" element={<Problems />} />
              <Route path="problems/:id" element={<ProblemDetail />} />
              
              <Route path="study-plans" element={<StudyPlans />} />
              <Route path="study-plans/:id" element={<StudyPlanDetail />} />
              <Route path="companies" element={<CompanyPrep />} />
              <Route path="leaderboard" element={<Leaderboard />} />

              {/* Protected Student Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="profile" element={<Profile />} />
                <Route path="bookmarks" element={<Bookmarks />} />
                <Route path="notes" element={<Notes />} />
              </Route>

              {/* Protected Admin Console Routes */}
              <Route path="admin" element={<AdminRoute />}>
                <Route element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="problems" element={<ManageProblems />} />
                  <Route path="users" element={<ManageUsers />} />
                  <Route path="patterns" element={<ManagePatterns />} />
                  <Route path="study-plans" element={<ManageStudyPlans />} />
                  <Route path="discussions" element={<ManageDiscussions />} />
                </Route>
              </Route>

              {/* 404 Catch-All */}
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
