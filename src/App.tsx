import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { GardenProvider } from './context/GardenContext';
import { ToastProvider } from './context/ToastContext';

// Layout
import { AppLayout } from './components/layout/AppLayout';

// Pages
import { Home } from './pages/Home';
import { Auth } from './pages/Auth';
import { Dashboard } from './pages/Dashboard';
import { PlantScanner } from './pages/PlantScanner';
import { PlantRecommendations } from './pages/PlantRecommendations';
import { MyGarden } from './pages/MyGarden';
import { PlantDetail } from './pages/PlantDetail';
import { CareScheduler } from './pages/CareScheduler';
import { GrowthTracker } from './pages/GrowthTracker';
import { SoilAssistant } from './pages/SoilAssistant';
import { HarvestPredictor } from './pages/HarvestPredictor';
import { Chatbot } from './pages/Chatbot';
import { ProfileSettings } from './pages/ProfileSettings';

// Protected Route Guard
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FAF9F3] flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-leaf border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <GardenProvider>
            <Routes>
              {/* Public Landing Page */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Auth />} />

              {/* Protected Gardening Application Routes */}
              <Route
                element={
                  <ProtectedRoute>
                    <AppLayout />
                  </ProtectedRoute>
                }
              >
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/scanner" element={<PlantScanner />} />
                <Route path="/recommendations" element={<PlantRecommendations />} />
                <Route path="/garden" element={<MyGarden />} />
                <Route path="/garden/:id" element={<PlantDetail />} />
                <Route path="/scheduler" element={<CareScheduler />} />
                <Route path="/growth" element={<GrowthTracker />} />
                <Route path="/soil" element={<SoilAssistant />} />
                <Route path="/harvest" element={<HarvestPredictor />} />
                <Route path="/chat" element={<Chatbot />} />
                <Route path="/settings" element={<ProfileSettings />} />
              </Route>

              {/* Fallback redirect */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </GardenProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
};

export default App;
