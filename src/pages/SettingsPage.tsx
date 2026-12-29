import React, { useState } from 'react';
import {
  Settings,
  User,
  Moon,
  Sun,
  Languages,
  Volume2,
  Accessibility,
  Save,
  CheckCircle2,
  Compass,
  Shield,
  Bell,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { RoutePreference } from '../types';

export const SettingsPage: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, voiceGuidance, setVoiceGuidance } = useLanguage();

  const [name, setName] = useState(user?.name || '');
  const [department, setDepartment] = useState(user?.department || '');
  const [defaultRoute, setDefaultRoute] = useState<RoutePreference>('shortest');
  const [wheelchairOnly, setWheelchairOnly] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, department });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center justify-between">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Settings className="w-6 h-6 text-[#10B981]" />
            User Settings & Navigation Preferences
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Personalize language, voice audio guidance, default routing modes, and profile details.
          </p>
        </div>
      </div>

      {/* Main Settings Form */}
      <form onSubmit={handleSave} className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <User className="w-4 h-4 text-[#10B981]" />
            <span>Profile Information</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] font-medium focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <div>
              <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                Email Address
              </label>
              <input
                type="email"
                disabled
                value={user?.email || ''}
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-[#E4EAE5] dark:border-[#304439] text-[#718078] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                Department / Program
              </label>
              <input
                type="text"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] font-medium focus:outline-none focus:border-[#10B981]"
              />
            </div>

            <div>
              <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                Assigned Role
              </label>
              <input
                type="text"
                disabled
                value={user?.role?.toUpperCase() || 'STUDENT'}
                className="w-full p-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 border border-[#E4EAE5] dark:border-[#304439] font-bold text-[#10B981] cursor-not-allowed"
              />
            </div>
          </div>
        </div>

        {/* Display & Navigation Preferences */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#10B981]" />
            <span>Navigation & System Experience</span>
          </h3>

          <div className="space-y-4 text-xs">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Theme Mode</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                  Toggle between Forest Ivory Light Mode and Deep Emerald Dark Mode.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439]">
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition ${
                    theme === 'light' ? 'bg-[#10B981] text-white shadow' : 'text-[#718078]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  className={`px-3 py-1 rounded-lg font-bold flex items-center gap-1.5 transition ${
                    theme === 'dark' ? 'bg-[#10B981] text-white shadow' : 'text-[#718078]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark</span>
                </button>
              </div>
            </div>

            {/* Language Selection */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Language / भाषा</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                  Choose UI & Turn-by-Turn spoken guidance language.
                </p>
              </div>
              <div className="flex items-center gap-1 p-1 rounded-xl bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439]">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    language === 'en' ? 'bg-[#10B981] text-white shadow' : 'text-[#718078]'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1 rounded-lg font-bold transition ${
                    language === 'hi' ? 'bg-[#10B981] text-white shadow' : 'text-[#718078]'
                  }`}
                >
                  हिंदी (Hindi)
                </button>
              </div>
            </div>

            {/* Voice Guidance Toggle */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Voice Audio Guidance</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                  Synthesize spoken instructions when navigating turns and stairs.
                </p>
              </div>
              <input
                type="checkbox"
                checked={voiceGuidance}
                onChange={(e) => setVoiceGuidance(e.target.checked)}
                className="w-5 h-5 accent-[#10B981] rounded cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between">
          {savedSuccess && (
            <span className="text-xs font-bold text-[#10B981] flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Settings updated successfully!
            </span>
          )}
          <button
            type="submit"
            className="ml-auto px-6 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center gap-2 shadow-md cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Preferences</span>
          </button>
        </div>
      </form>
    </div>
  );
};
