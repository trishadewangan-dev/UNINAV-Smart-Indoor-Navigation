import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export const ForgotPasswordPage: React.FC = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    if (!email.trim()) {
      setErrorMessage('Please enter your email address.');
      return;
    }
    setLoading(true);
    const res = await forgotPassword(email);
    setLoading(false);
    if (res.success) {
      setStatusMessage(res.message || 'Reset link sent.');
    } else {
      setErrorMessage(res.error || 'Failed to dispatch reset link.');
    }
  };

  return (
    <div className="max-w-md mx-auto py-12 space-y-6">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-2xl bg-[#10B981] flex items-center justify-center text-white mx-auto shadow-lg">
          <Compass className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">
          Reset Password
        </h2>
        <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
          Enter your registered email to receive verification instructions.
        </p>
      </div>

      <div className="bg-white dark:bg-[#1C2B23] p-6 rounded-3xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
        {errorMessage && (
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-800 dark:text-red-300">
            {errorMessage}
          </div>
        )}

        {statusMessage ? (
          <div className="p-4 rounded-xl bg-emerald-50 dark:bg-[#142D24] border border-[#10B981] text-xs text-[#142D24] dark:text-emerald-300 space-y-2">
            <div className="flex items-center gap-2 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span>Reset Link Dispatched</span>
            </div>
            <p className="leading-relaxed">{statusMessage}</p>
            <div className="pt-2">
              <Link
                to="/login"
                className="text-xs font-bold text-[#10B981] hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Login</span>
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                Registered Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-3 text-[#718078]" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@uninav.edu"
                  className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-9 pr-3 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-extrabold text-xs transition shadow-md cursor-pointer"
            >
              Send Password Reset Link
            </button>
          </form>
        )}

        <div className="text-center pt-2 border-t border-[#E4EAE5] dark:border-[#304439] text-xs">
          <Link
            to="/login"
            className="text-[#718078] dark:text-[#A7B5AC] hover:text-[#10B981] font-bold flex items-center justify-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to sign in</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
