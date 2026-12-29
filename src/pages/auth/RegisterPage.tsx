import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Compass,
  User,
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ShieldCheck,
  Building2,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

export const RegisterPage: React.FC = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('student');
  const [department, setDepartment] = useState('Computer Science & Engineering');
  const [adminKey, setAdminKey] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    // 1. Validation
    if (!name.trim() || name.trim().length < 2) {
      setErrorMessage('Full name must be at least 2 characters long.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMessage('Please enter a valid email address (e.g. name@campus.edu).');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters in length.');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Passwords do not match. Please re-enter.');
      return;
    }

    if (role === 'admin' && !adminKey.trim()) {
      setErrorMessage('Administrator registration requires the Master Admin Security Key (Testing key: UNINAV-ADMIN-KEY-2026).');
      return;
    }

    setLoading(true);
    const res = await register(name, email, password, role, {
      department,
      adminKey: role === 'admin' ? adminKey : undefined,
    });
    setLoading(false);

    if (res.success) {
      setSuccessMessage('Account registered successfully! Redirecting to your dashboard...');
      setTimeout(() => {
        navigate(`/dashboard/${role}`, { replace: true });
      }, 1000);
    } else {
      setErrorMessage(res.error || 'Registration failed. Please check your information.');
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white mx-auto shadow-xl">
          <Compass className="w-8 h-8" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#142D24] dark:text-[#F3F7F4] tracking-tight">
          Create an Account
        </h2>
        <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
          Join the UNINAV smart campus navigation community
        </p>
      </div>

      {/* Main Registration Form Card */}
      <div className="bg-white dark:bg-[#1C2B23] p-6 sm:p-7 rounded-3xl border border-[#E4EAE5] dark:border-[#304439] shadow-sm space-y-5">
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-300 flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{errorMessage}</p>
          </div>
        )}

        {successMessage && (
          <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-start gap-2.5 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
            <p className="leading-relaxed">{successMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Full Name */}
          <div>
            <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Aarav Sharma"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="aarav@uninav.edu"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition"
              />
            </div>
          </div>

          {/* Password with Show/Hide toggle */}
          <div>
            <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
              Password (min. 6 characters)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-10 pr-10 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 p-0.5 text-[#718078] hover:text-[#17231D] dark:hover:text-[#F3F7F4] transition"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Confirm Password with Show/Hide toggle */}
          <div>
            <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-10 pr-10 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2.5 p-0.5 text-[#718078] hover:text-[#17231D] dark:hover:text-[#F3F7F4] transition"
                title={showConfirmPassword ? 'Hide password' : 'Show password'}
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Role selection & Department */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
                Campus Role
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
              >
                <option value="student">Student</option>
                <option value="visitor">Visitor / Guest</option>
                <option value="faculty">Faculty / Staff</option>
                <option value="admin">Administrator</option>
              </select>
            </div>

            <div>
              <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
                Department
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                placeholder="Computer Science"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
              />
            </div>
          </div>

          {/* Admin Security Key requirement if Admin role is selected */}
          {role === 'admin' && (
            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 space-y-2 animate-in fade-in">
              <div className="flex items-center gap-1.5 text-amber-800 dark:text-amber-300 font-bold">
                <KeyRound className="w-4 h-4" />
                <span>Admin Master Security Key Required</span>
              </div>
              <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                To prevent privilege escalation, enter the master key (For testing, enter:{' '}
                <strong className="font-mono text-amber-900 dark:text-amber-200">UNINAV-ADMIN-KEY-2026</strong>):
              </p>
              <input
                type="text"
                required
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter UNINAV-ADMIN-KEY-2026"
                className="w-full bg-white dark:bg-[#101A15] border border-amber-300 dark:border-amber-700 rounded-xl px-3 py-2 text-xs font-mono font-bold focus:outline-none"
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-60 text-white font-extrabold text-xs transition shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Registering Account...</span>
              </>
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Link to Login */}
        <div className="text-center pt-3 border-t border-[#E4EAE5] dark:border-[#304439] text-xs text-[#718078] dark:text-[#A7B5AC]">
          Already have an account?{' '}
          <Link to="/login" className="text-[#10B981] font-bold hover:underline">
            Sign In here
          </Link>
        </div>
      </div>
    </div>
  );
};
