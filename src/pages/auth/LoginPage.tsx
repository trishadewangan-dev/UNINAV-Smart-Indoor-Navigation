import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import {
  Compass,
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  User,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { UserRole } from '../../types';

export const LoginPage: React.FC = () => {
  const { login, loginDemo, demoAccounts } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Determine redirect target after login
  const from = (location.state as any)?.from?.pathname;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    if (!password) {
      setErrorMessage('Please enter your password.');
      return;
    }

    setLoading(true);
    const res = await login(trimmedEmail, password, rememberMe);
    setLoading(false);

    if (res.success) {
      if (from) {
        navigate(from, { replace: true });
      } else {
        // Redirect to role dashboard or navigator based on user
        navigate('/navigator', { replace: true });
      }
    } else {
      setErrorMessage(res.error || 'Authentication failed. Please verify credentials.');
    }
  };

  const handleQuickFill = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setErrorMessage(null);
  };

  const handleInstantDemoLogin = async (targetRole: UserRole) => {
    setLoading(true);
    setErrorMessage(null);
    const res = await loginDemo(targetRole);
    setLoading(false);
    if (res.success) {
      navigate(`/dashboard/${targetRole}`, { replace: true });
    }
  };

  return (
    <div className="max-w-md mx-auto py-8 px-4 space-y-6">
      {/* Brand Header */}
      <div className="text-center space-y-2">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white mx-auto shadow-xl">
          <Compass className="w-8 h-8 animate-spin" style={{ animationDuration: '30s' }} />
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-[#142D24] dark:text-[#F3F7F4] tracking-tight">
          Sign In to UNINAV
        </h2>
        <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
          Smart Indoor Navigation & Campus Intelligence Platform
        </p>
      </div>

      {/* Main Login Form Card */}
      <div className="bg-white dark:bg-[#1C2B23] p-6 sm:p-7 rounded-3xl border border-[#E4EAE5] dark:border-[#304439] shadow-sm space-y-5">
        {errorMessage && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-300 flex items-start gap-2.5 animate-in fade-in">
            <AlertCircle className="w-4 h-4 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <p className="leading-relaxed">{errorMessage}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Email field */}
          <div>
            <label className="font-bold text-[#142D24] dark:text-[#F3F7F4] block mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@uninav.edu"
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-10 pr-3 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition"
              />
            </div>
          </div>

          {/* Password field with Show/Hide toggle */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-bold text-[#142D24] dark:text-[#F3F7F4]">
                Password
              </label>
              <Link
                to="/forgot-password"
                className="text-[#10B981] hover:underline text-[11px] font-semibold"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-3 text-[#718078] dark:text-[#A7B5AC]" />
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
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

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none text-[#718078] dark:text-[#A7B5AC] hover:text-[#17231D] dark:hover:text-white">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-[#10B981] rounded cursor-pointer"
              />
              <span>Remember this session</span>
            </label>
          </div>

          {/* Submit Button with Loading Indicator */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-60 text-white font-extrabold text-xs transition shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-98"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Authenticating...</span>
              </>
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Link to Register */}
        <div className="text-center pt-3 border-t border-[#E4EAE5] dark:border-[#304439] text-xs text-[#718078] dark:text-[#A7B5AC]">
          Don't have an account yet?{' '}
          <Link to="/register" className="text-[#10B981] font-bold hover:underline">
            Create an Account
          </Link>
        </div>
      </div>

      {/* Clearly Labelled Safe Demo Test Accounts */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-3xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <KeyRound className="w-4 h-4 text-[#10B981]" />
            <span className="text-xs font-bold text-[#142D24] dark:text-[#F3F7F4]">
              Safe Demo Test Credentials
            </span>
          </div>
          <span className="text-[10px] font-bold text-[#10B981] bg-[#DCEFE4] dark:bg-[#142D24] px-2 py-0.5 rounded-full">
            Test Mode
          </span>
        </div>

        <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
          Click any card to auto-fill test credentials or click <strong>1-Click Sign In</strong>:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          {demoAccounts.map((d) => (
            <div
              key={d.role}
              className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] bg-[#F8F7F0]/60 dark:bg-[#101A15]/60 hover:border-[#10B981] transition flex flex-col justify-between space-y-2"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold capitalize text-[#142D24] dark:text-[#F3F7F4]">
                    {d.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleQuickFill(d.email, d.passwordHint)}
                    className="text-[10px] font-bold text-[#10B981] hover:underline"
                  >
                    Auto-Fill
                  </button>
                </div>
                <p className="text-[11px] font-mono text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                  {d.email}
                </p>
                <p className="text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                  Pass: <span className="font-mono font-bold text-[#142D24] dark:text-white">{d.passwordHint}</span>
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleInstantDemoLogin(d.role)}
                className="w-full py-1.5 px-2 rounded-lg bg-[#142D24] dark:bg-[#10B981] text-white text-[11px] font-bold hover:opacity-90 transition text-center"
              >
                1-Click Sign In
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
