import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { CampusDataProvider } from './context/CampusDataContext';
import { AppLayout } from './components/layout/AppLayout';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { StudentDashboard } from './pages/dashboards/StudentDashboard';
import { VisitorDashboard } from './pages/dashboards/VisitorDashboard';
import { FacultyDashboard } from './pages/dashboards/FacultyDashboard';
import { AdminDashboard } from './pages/dashboards/AdminDashboard';
import { NavigatorPage } from './pages/NavigatorPage';
import { CampusDirectoryPage } from './pages/CampusDirectoryPage';
import { FacultyFinderPage } from './pages/FacultyFinderPage';
import { RoomAvailabilityPage } from './pages/RoomAvailabilityPage';
import { QRScannerPage } from './pages/QRScannerPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { NavigationHistoryPage } from './pages/NavigationHistoryPage';
import { FavouritesPage } from './pages/FavouritesPage';
import { AnnouncementsPage } from './pages/AnnouncementsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { EmergencyPage } from './pages/EmergencyPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminControlCenterPage } from './pages/admin/AdminControlCenterPage';
import { AdminAIBlasterPage } from './pages/admin/AdminAIBlasterPage';

import { ProtectedRoute } from './components/common/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LanguageProvider>
          <AuthProvider>
            <CampusDataProvider>
              <AppLayout>
                <Routes>
                  {/* Public Landing & Auth */}
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/forgot-password" element={<ForgotPasswordPage />} />

                  {/* Core Navigation & Search (Accessible to all guests & users) */}
                  <Route path="/navigator" element={<NavigatorPage />} />
                  <Route path="/scanner" element={<QRScannerPage />} />
                  <Route path="/directory" element={<CampusDirectoryPage />} />
                  <Route path="/faculty" element={<FacultyFinderPage />} />
                  <Route path="/rooms" element={<RoomAvailabilityPage />} />
                  <Route path="/facilities" element={<FacilitiesPage />} />
                  <Route path="/emergency" element={<EmergencyPage />} />
                  <Route path="/announcements" element={<AnnouncementsPage />} />

                  {/* Protected Role-Based Dashboards */}
                  <Route
                    path="/dashboard/student"
                    element={
                      <ProtectedRoute requiredRole="student">
                        <StudentDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/visitor"
                    element={
                      <ProtectedRoute requiredRole="visitor">
                        <VisitorDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/faculty"
                    element={
                      <ProtectedRoute requiredRole="faculty">
                        <FacultyDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/dashboard/admin"
                    element={
                      <ProtectedRoute requiredRole="admin">
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected User Journeys */}
                  <Route
                    path="/history"
                    element={
                      <ProtectedRoute>
                        <NavigationHistoryPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/favourites"
                    element={
                      <ProtectedRoute>
                        <FavouritesPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/analytics"
                    element={
                      <ProtectedRoute>
                        <AnalyticsPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute>
                        <SettingsPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Protected Admin Exclusive Modules */}
                  <Route
                    path="/admin/manage"
                    element={
                      <ProtectedRoute requiredRole="admin">
                        <AdminControlCenterPage />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/ai-blaster"
                    element={
                      <ProtectedRoute requiredRole="admin">
                        <AdminAIBlasterPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </AppLayout>
            </CampusDataProvider>
          </AuthProvider>
        </LanguageProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
