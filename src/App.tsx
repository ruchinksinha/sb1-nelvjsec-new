import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/auth/Login';
import Signup from './components/auth/Signup';
import Dashboard from './components/dashboard/Dashboard';
import Profile from './components/profile/Profile';
import AgentCatalog from './components/agents/AgentCatalog';
import Navbar from './components/layout/Navbar';
import { User } from './types/auth';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentView, setCurrentView] = useState<'login' | 'signup' | 'dashboard' | 'profile' | 'catalog'>('login');

  // Set dashboard as default view when user logs in
  React.useEffect(() => {
    if (user && (currentView === 'login' || currentView === 'signup')) {
      setCurrentView('dashboard');
    }
  }, [user, currentView]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        {currentView === 'login' ? (
          <Login onSwitchToSignup={() => setCurrentView('signup')} />
        ) : (
          <Signup onSwitchToLogin={() => setCurrentView('login')} />
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar 
        user={user} 
        currentView={currentView}
        onNavigate={setCurrentView}
      />
      <main className="pt-16">
        {currentView === 'dashboard' && <Dashboard onNavigate={setCurrentView} />}
        {currentView === 'profile' && <Profile />}
        {currentView === 'catalog' && <AgentCatalog onNavigate={setCurrentView} />}
      </main>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;