import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout/Layout';
import CustomCursor from './components/UI/CustomCursor';
import FloatingCurves from './components/UI/FloatingCurves';
import MorphingShapes from './components/UI/MorphingShapes';

// Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TeamPage from './pages/TeamPage';
import EventsPage from './pages/EventsPage';
import EventDetailPage from './pages/EventDetailPage';
import PublicationsPage from './pages/PublicationsPage';
import AchievementsPage from './pages/AchievementsPage';
import SocietiesPage from './pages/SocietiesPage';
import SocietyDetailPage from './pages/SocietyDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import NotFoundPage from './pages/NotFoundPage';

// Protected Route Component
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AuthProvider>
          <div className="App">
            <CustomCursor />
            <FloatingCurves />
            <MorphingShapes />
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={
              <Layout>
                <HomePage />
              </Layout>
            } />
            
            <Route path="/about" element={
              <Layout>
                <AboutPage />
              </Layout>
            } />
            
            <Route path="/team" element={
              <Layout>
                <TeamPage />
              </Layout>
            } />
            
            <Route path="/events" element={
              <Layout>
                <EventsPage />
              </Layout>
            } />
            
            <Route path="/events/:id" element={
              <Layout>
                <EventDetailPage />
              </Layout>
            } />
            
            <Route path="/publications" element={
              <Layout>
                <PublicationsPage />
              </Layout>
            } />
            
            <Route path="/achievements" element={
              <Layout>
                <AchievementsPage />
              </Layout>
            } />
            
            <Route path="/societies" element={
              <Layout>
                <SocietiesPage />
              </Layout>
            } />
            
            <Route path="/societies/:name" element={
              <Layout>
                <SocietyDetailPage />
              </Layout>
            } />

            {/* Auth Routes */}
            <Route path="/login" element={
              <Layout showFooter={false}>
                <LoginPage />
              </Layout>
            } />
            
            <Route path="/register" element={
              <Layout showFooter={false}>
                <RegisterPage />
              </Layout>
            } />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Layout>
                  <DashboardPage />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/profile" element={
              <ProtectedRoute>
                <Layout>
                  <ProfilePage />
                </Layout>
              </ProtectedRoute>
            } />

            {/* 404 Page */}
            <Route path="*" element={
              <Layout>
                <NotFoundPage />
              </Layout>
            } />
          </Routes>

          {/* Toast Notifications */}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: '#363636',
                color: '#fff',
              },
              success: {
                duration: 3000,
                iconTheme: {
                  primary: '#10B981',
                  secondary: '#fff',
                },
              },
              error: {
                duration: 4000,
                iconTheme: {
                  primary: '#EF4444',
                  secondary: '#fff',
                },
              },
            }}
          />
          </div>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
