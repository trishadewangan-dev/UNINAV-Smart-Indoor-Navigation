import React from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, LogIn, Lock } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredRole?: UserRole;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children, requiredRole }) => {
  const { user, role, isAuthenticated, isLoading, loginDemo } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-3 border-[#10B981] border-t-transparent rounded-full animate-spin" />
        <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-semibold">
          Verifying security clearance...
        </span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role clearance check
  if (requiredRole && role !== requiredRole) {
    return (
      <div className="max-w-lg mx-auto py-12 px-4 space-y-6">
        <div className="bg-white dark:bg-[#1C2B23] p-8 rounded-3xl border border-red-200 dark:border-red-900/50 shadow-xl text-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
              Access Restricted
            </h2>
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
              This module requires <span className="font-bold uppercase text-red-600 dark:text-red-400">{requiredRole}</span> permissions. You are currently authenticated as <span className="font-bold uppercase text-[#10B981]">{role}</span> ({user?.name}).
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
            <button
              onClick={() => navigate(`/dashboard/${role}`)}
              className="px-4 py-2.5 rounded-xl bg-[#142D24] dark:bg-[#304439] hover:bg-[#1F513B] text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to My {role.toUpperCase()} Dashboard</span>
            </button>

            {requiredRole === 'admin' && (
              <button
                onClick={async () => {
                  await loginDemo('admin');
                  navigate(location.pathname);
                }}
                className="px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <Lock className="w-4 h-4" />
                <span>Switch to Demo Admin</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
