import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { ROUTES } from "@/utils/constants";
import { ToastProvider } from "@/hooks/useToast";

// Layout
import DashboardLayout from "@/components/layout/DashboardLayout";

// Public Pages
import Landing from "@/pages/Landing";
import Login from "@/pages/Login";
import Register from "@/pages/Register";

// Protected Pages
import Dashboard from "@/pages/Dashboard";
import Budget from "@/pages/Budget";
import Savings from "@/pages/Savings";
import Investments from "@/pages/Investments";
import AIChat from "@/pages/AIChat";
import Profile from "@/pages/Profile";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated =
    localStorage.getItem("finsight_auth_token") !== null;

  return isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to={ROUTES.LOGIN} replace />
  );
};

const PublicRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const isAuthenticated =
    localStorage.getItem("finsight_auth_token") !== null;

  return !isAuthenticated ? (
    <>{children}</>
  ) : (
    <Navigate to={ROUTES.DASHBOARD} replace />
  );
};

const App: React.FC = () => {
  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen bg-slate-950 text-slate-100">
          <Routes>
            {/* Public Routes */}
            <Route path={ROUTES.HOME} element={<Landing />} />

            <Route
              path={ROUTES.LOGIN}
              element={
                <PublicRoute>
                  <Login />
                </PublicRoute>
              }
            />

            <Route
              path={ROUTES.REGISTER}
              element={
                <PublicRoute>
                  <Register />
                </PublicRoute>
              }
            />

            {/* Protected Routes */}
            <Route
              element={
                <ProtectedRoute>
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
              <Route path={ROUTES.BUDGET} element={<Budget />} />
              <Route path={ROUTES.SAVINGS} element={<Savings />} />
              <Route
                path={ROUTES.INVESTMENTS}
                element={<Investments />}
              />
              <Route path={ROUTES.AI_CHAT} element={<AIChat />} />
              <Route path={ROUTES.PROFILE} element={<Profile />} />
            </Route>

            {/* Fallback */}
            <Route
              path="*"
              element={<Navigate to={ROUTES.HOME} replace />}
            />
          </Routes>
        </div>
      </Router>
    </ToastProvider>
  );
};

export default App;
