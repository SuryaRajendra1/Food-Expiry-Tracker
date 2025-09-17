import React, { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './components/AuthProvider';
import { AuthForm } from './components/auth/AuthForm';
import { Header } from './components/layout/Header';
import { Dashboard } from './components/dashboard/Dashboard';
import { ProfileModal } from './components/profile/ProfileModal';
import { useAuth } from './hooks/useAuth';

const SupabaseSetupMessage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full text-center">
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl">🥬</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Setup Required</h1>
        <p className="text-gray-600 mb-6">
          To use FreshTracker, you need to connect to Supabase first.
        </p>
        <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-emerald-800">
            Click the <strong>"Connect to Supabase"</strong> button in the top right corner to set up your database.
          </p>
        </div>
        <p className="text-xs text-gray-500">
          This will automatically configure your database tables and security policies.
        </p>
      </div>
    </div>
  );
};

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [showProfile, setShowProfile] = useState(false);
  
  // Check if Supabase is properly configured
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
  
  if (!supabaseUrl || !supabaseAnonKey || supabaseUrl === 'undefined' || supabaseAnonKey === 'undefined') {
    return <SupabaseSetupMessage />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center mb-6">
            <div className="w-8 h-8 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 justify-center">
              <span className="text-2xl">🥬</span>
              <h1 className="text-2xl font-bold text-gray-900">FreshTracker</h1>
            </div>
            <p className="text-gray-600">Loading your food tracker...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthForm mode={authMode} onModeChange={setAuthMode} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header onProfileClick={() => setShowProfile(true)} />
      <Dashboard />
      
      {showProfile && (
        <ProfileModal onClose={() => setShowProfile(false)} />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            style: {
              background: '#059669',
            },
          },
          error: {
            style: {
              background: '#DC2626',
            },
          },
        }}
      />
    </AuthProvider>
  );
}

export default App;