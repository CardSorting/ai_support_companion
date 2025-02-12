import { useEffect, useState } from 'react';
import { User } from '@supabase/supabase-js';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './services/supabase';
import { LandingPage } from './components/LandingPage/LandingPage';
import { ChatPage } from './components/Chat/ChatPage';
import { AuthCallback } from './components/Auth/AuthCallback';
import { AuthenticatedLayout } from './components/Layout/AuthenticatedLayout';
import { CompanionsPage } from './features/companions/pages/CompanionsPage';
import { MyCompanionsPage } from './features/companions/pages/MyCompanionsPage';
import { CreateCompanionPage } from './features/companions/pages/CreateCompanionPage';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Listen for changes on auth state (sign in, sign out, etc.)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route
          path="/"
          element={user ? <Navigate to="/chat" replace /> : <LandingPage />}
        />
        <Route path="/auth/callback" element={<AuthCallback />} />

        {/* Protected routes */}
        <Route
          element={user ? <AuthenticatedLayout /> : <Navigate to="/" replace />}
        >
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/companions">
            <Route index element={<CompanionsPage />} />
            <Route path="my" element={<MyCompanionsPage />} />
          </Route>
          <Route path="/companions/new" element={<CreateCompanionPage />} />
          <Route path="/companions/:id/edit" element={<Navigate to="/companions" replace />} /> {/* TODO: Create CompanionForm */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
