import type { ReactNode } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { Home } from './pages/Home';
import { Philosophy } from './pages/Philosophy';
import { Dashboard } from './pages/Dashboard';
import { History } from './pages/History';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';

function ProtectedAppRoute({ children }: { children: ReactNode }) {
  const { isSignedIn, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream font-sans text-[13px] uppercase tracking-[1.6px] text-body">
        Loading CareClock…
      </div>
    );
  }
  if (!isSignedIn) {
    return <Navigate to="/signin" replace />;
  }
  return <DashboardLayout>{children}</DashboardLayout>;
}

function App() {
  return (
    <AuthProvider>
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1A1A1A',
            color: '#F4EFE9',
            borderRadius: '0px',
            fontFamily: '"DM Sans", system-ui, sans-serif',
            fontSize: '13px',
          },
        }}
      />
      <Routes>
        {/* Public marketing pages */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />
        <Route
          path="/philosophy"
          element={
            <Layout>
              <Philosophy />
            </Layout>
          }
        />

        {/* Standalone Auth pages */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Dedicated App pages (separated from marketing layout & protected) */}
        <Route
          path="/dashboard"
          element={
            <ProtectedAppRoute>
              <Dashboard />
            </ProtectedAppRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedAppRoute>
              <History />
            </ProtectedAppRoute>
          }
        />
      </Routes>
    </AuthProvider>
  );
}

export default App;
