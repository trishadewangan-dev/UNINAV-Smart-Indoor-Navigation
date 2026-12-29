import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import {
  Compass,
  LayoutDashboard,
  Map,
  Users,
  DoorOpen,
  QrCode,
  History,
  Heart,
  Layers,
  Sparkles,
  Bell,
  BarChart3,
  Settings,
  ShieldAlert,
  Moon,
  Sun,
  Menu,
  X,
  Languages,
  Database,
  Search,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useLanguage } from '../../context/LanguageContext';
import { PWAInstallButton } from '../common/PWAInstallButton';
import { OfflineIndicator } from '../common/OfflineIndicator';
import { FirebaseGuideModal } from '../common/FirebaseGuideModal';
import { AIBlasterWidget } from '../ai/AIBlasterWidget';
import { UserRole } from '../../types';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { user, role, switchRole, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [firebaseModalOpen, setFirebaseModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/navigator?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const roleDashboardPath = `/dashboard/${role}`;

  const navLinks = [
    { to: '/navigator', icon: Compass, label: t('nav.navigator'), badge: 'Live' },
    { to: roleDashboardPath, icon: LayoutDashboard, label: t('nav.dashboard') },
    { to: '/directory', icon: Building2, label: t('nav.directory') },
    { to: '/faculty', icon: Users, label: t('nav.faculty') },
    { to: '/rooms', icon: DoorOpen, label: t('nav.rooms') },
    { to: '/scanner', icon: QrCode, label: t('nav.scanner') },
    { to: '/facilities', icon: Layers, label: t('nav.facilities') },
    { to: '/history', icon: History, label: t('nav.history') },
    { to: '/favourites', icon: Heart, label: t('nav.favourites') },
    { to: '/announcements', icon: Bell, label: t('nav.announcements') },
    { to: '/analytics', icon: BarChart3, label: t('nav.analytics') },
  ];

  const adminLinks = [
    { to: '/admin/manage', icon: ShieldCheck, label: t('nav.adminCenter'), adminOnly: true },
    { to: '/admin/ai-blaster', icon: Sparkles, label: t('nav.adminBlaster'), adminOnly: true },
  ];

  return (
    <div className="min-h-screen flex bg-[#F8F7F0] dark:bg-[#101A15] text-[#17231D] dark:text-[#F3F7F4] transition-colors duration-200">
      {/* SIDEBAR for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[#142D24] text-white border-r border-[#1F513B] select-none">
        {/* Brand Header */}
        <div className="p-5 border-b border-[#1F513B] flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#10B981] to-[#059669] flex items-center justify-center text-white shadow-lg">
            <Compass className="w-6 h-6 animate-spin" style={{ animationDuration: '30s' }} />
          </div>
          <div>
            <h1 className="font-extrabold text-lg tracking-wider text-white">UNINAV</h1>
            <p className="text-[10px] text-[#A7B5AC] font-medium leading-tight">
              Navigate Smarter. Explore Better.
            </p>
          </div>
        </div>

        {/* Current User & Quick Role Switcher */}
        <div className="px-4 py-3 border-b border-[#1F513B] bg-[#101A15]/40">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-[#A7B5AC]">
              Active Role
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#10B981]/20 text-[#34D399] border border-[#10B981]/30 uppercase">
              {role}
            </span>
          </div>
          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-[#142D24] border border-[#1F513B]">
            {(['student', 'visitor', 'faculty', 'admin'] as UserRole[]).map((r) => (
              <button
                key={r}
                onClick={async () => {
                  switchRole(r);
                  navigate(`/dashboard/${r}`);
                }}
                className={`py-1 text-[10px] font-bold rounded-lg capitalize transition cursor-pointer ${
                  role === r
                    ? 'bg-[#10B981] text-white shadow-sm'
                    : 'text-[#A7B5AC] hover:text-white hover:bg-white/5'
                }`}
                title={`Switch active session to ${r}`}
              >
                {r === 'faculty' ? 'Staff' : r}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Links Scrollable */}
        <div className="flex-1 py-3 px-3 overflow-y-auto space-y-1">
          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A7B5AC]">
            Campus Navigation
          </div>

          {navLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#10B981] text-white shadow-md'
                    : 'text-[#DCEFE4] hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-md bg-[#34D399] text-[#142D24]">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}

          {/* Admin section */}
          <div className="pt-3 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#A7B5AC]">
            Administration
          </div>
          {adminLinks.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.to;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-[#10B981] text-white shadow-md'
                    : 'text-[#DCEFE4] hover:bg-white/10 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
              </NavLink>
            );
          })}

          {/* Safety & Emergency */}
          <div className="pt-3">
            <NavLink
              to="/emergency"
              className={`flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold transition border ${
                location.pathname === '/emergency'
                  ? 'bg-red-600 text-white border-red-500 shadow'
                  : 'bg-red-500/15 text-red-300 border-red-500/30 hover:bg-red-500/25'
              }`}
            >
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <span>{t('nav.emergency')}</span>
            </NavLink>
          </div>
        </div>

        {/* Sidebar Footer */}
        <div className="p-3 border-t border-[#1F513B] space-y-2">
          <NavLink
            to="/settings"
            className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-[#DCEFE4] hover:bg-white/10 hover:text-white transition"
          >
            <Settings className="w-4 h-4" />
            <span>{t('nav.settings')}</span>
          </NavLink>

          {user ? (
            <button
              onClick={() => {
                logout();
                navigate('/login');
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-red-200 transition cursor-pointer"
            >
              <LogOut className="w-4 h-4 text-red-400" />
              <span>Sign Out</span>
            </button>
          ) : (
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              <NavLink
                to="/login"
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-xs font-bold bg-[#10B981] text-white hover:bg-[#059669] transition"
              >
                <span>Sign In</span>
              </NavLink>
              <NavLink
                to="/register"
                className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-xl text-xs font-bold border border-[#34D399] text-[#34D399] hover:bg-[#10B981]/15 transition"
              >
                <span>Register</span>
              </NavLink>
            </div>
          )}

          <button
            onClick={() => setFirebaseModalOpen(true)}
            className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-[11px] text-[#A7B5AC] hover:text-white transition cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Database className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Database Engine</span>
            </div>
            <span className="text-[9px] text-[#34D399] font-bold">Demo/Local</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 bg-white/80 dark:bg-[#142D24]/80 backdrop-blur-md border-b border-[#E4EAE5] dark:border-[#304439] px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Mobile menu trigger & title */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-[#DCEFE4] dark:hover:bg-[#1F513B] text-[#142D24] dark:text-white transition"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm font-bold text-[#142D24] dark:text-[#F3F7F4]">
              <span>UNINAV</span>
              <span className="text-xs px-2 py-0.5 rounded-md bg-[#DCEFE4] dark:bg-[#1C2B23] text-[#1F513B] dark:text-[#34D399] font-semibold">
                Smart Indoor Navigation
              </span>
            </div>
          </div>

          {/* Quick Search */}
          <form
            onSubmit={handleGlobalSearch}
            className="flex-1 max-w-md hidden md:flex items-center relative"
          >
            <Search className="w-4 h-4 absolute left-3.5 text-[#718078] dark:text-[#A7B5AC]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search any room, lab, faculty, or department..."
              className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-9 pr-4 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981] transition shadow-xs"
            />
          </form>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2">
            {/* PWA Install Button */}
            <PWAInstallButton />

            {/* Language Toggle (En / Hi) */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              title="Toggle Language (English / Hindi)"
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-[#E4EAE5] dark:border-[#304439] bg-white dark:bg-[#1C2B23] text-xs font-bold text-[#17231D] dark:text-[#F3F7F4] hover:bg-[#DCEFE4] dark:hover:bg-[#1F513B] transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-[#10B981]" />
              <span>{language === 'en' ? 'EN' : 'HI'}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              title="Toggle Light / Dark Mode"
              className="p-2 rounded-xl border border-[#E4EAE5] dark:border-[#304439] bg-white dark:bg-[#1C2B23] text-[#17231D] dark:text-[#F3F7F4] hover:bg-[#DCEFE4] dark:hover:bg-[#1F513B] transition cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Moon className="w-4 h-4 text-[#1F513B]" />
              )}
            </button>

            {/* User Profile Pill or Sign In */}
            {user ? (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/settings"
                  className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] transition shadow-xs"
                >
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-bold flex items-center justify-center">
                      {user.name.charAt(0)}
                    </div>
                  )}
                  <span className="text-xs font-semibold hidden sm:inline max-w-[100px] truncate text-[#17231D] dark:text-[#F3F7F4]">
                    {user.name}
                  </span>
                </NavLink>
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  title="Sign Out"
                  className="p-1.5 rounded-full text-[#718078] hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink
                  to="/login"
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#10B981] text-white hover:bg-[#059669] transition shadow-xs"
                >
                  Sign In
                </NavLink>
              </div>
            )}
          </div>
        </header>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative w-72 max-w-[80vw] bg-[#142D24] text-white flex flex-col h-full shadow-2xl p-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#1F513B]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#10B981] flex items-center justify-center text-white">
                    <Compass className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-base">UNINAV</span>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg text-[#A7B5AC] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Role Switcher */}
              <div className="my-3 p-2 rounded-xl bg-[#101A15] border border-[#1F513B]">
                <span className="text-[10px] font-bold text-[#A7B5AC] uppercase block mb-1">
                  Active Role
                </span>
                <div className="grid grid-cols-2 gap-1 text-[11px]">
                  {(['student', 'visitor', 'faculty', 'admin'] as UserRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => {
                        switchRole(r);
                        setMobileMenuOpen(false);
                        navigate(`/dashboard/${r}`);
                      }}
                      className={`py-1 rounded text-center font-bold capitalize ${
                        role === r ? 'bg-[#10B981] text-white' : 'text-[#A7B5AC]'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Links */}
              <div className="flex-1 overflow-y-auto space-y-1">
                {navLinks.concat(adminLinks).map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-semibold text-[#DCEFE4] hover:bg-white/10"
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </NavLink>
                ))}
                <NavLink
                  to="/emergency"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-bold text-red-300 bg-red-500/20 mt-2"
                >
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  <span>{t('nav.emergency')}</span>
                </NavLink>
              </div>

              <div className="pt-3 border-t border-[#1F513B] space-y-2">
                {user ? (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                      navigate('/login');
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-red-500/20 hover:bg-red-500/30 text-xs font-semibold text-red-300 flex items-center justify-center gap-2 cursor-pointer transition"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    <span>Sign Out ({user.name})</span>
                  </button>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <NavLink
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 text-center rounded-xl bg-[#10B981] text-white text-xs font-bold"
                    >
                      Sign In
                    </NavLink>
                    <NavLink
                      to="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-2 text-center rounded-xl border border-[#34D399] text-[#34D399] text-xs font-bold"
                    >
                      Register
                    </NavLink>
                  </div>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setFirebaseModalOpen(true);
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-white/5 text-xs text-[#A7B5AC] flex items-center justify-between"
                >
                  <span>Firebase Engine</span>
                  <span className="text-[#10B981] font-bold text-[10px]">Config Info</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Child Pages Content */}
        <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Floating AI BLASTER Assistant */}
      <AIBlasterWidget />

      {/* Offline Connectivity Toast */}
      <OfflineIndicator />

      {/* Firebase & Data Architecture Guide Modal */}
      <FirebaseGuideModal
        isOpen={firebaseModalOpen}
        onClose={() => setFirebaseModalOpen(false)}
      />
    </div>
  );
};
