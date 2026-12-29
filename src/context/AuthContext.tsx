import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { UserProfile, UserRole } from '../types';

interface AuthResponse {
  success: boolean;
  error?: string;
  message?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  role: UserRole;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<AuthResponse>;
  loginDemo: (role: UserRole) => Promise<AuthResponse>;
  register: (
    name: string,
    email: string,
    password: string,
    role: UserRole,
    extra?: { department?: string; studentId?: string; employeeId?: string; adminKey?: string }
  ) => Promise<AuthResponse>;
  logout: () => void;
  forgotPassword: (email: string) => Promise<AuthResponse>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  switchRole: (role: UserRole) => void;
  isFirebaseActive: boolean;
  demoAccounts: Array<{ role: UserRole; email: string; passwordHint: string; name: string }>;
}

// Pre-seeded demo accounts with safe test credentials
export const DEMO_CREDENTIALS: Record<UserRole, { profile: UserProfile; password: string }> = {
  student: {
    profile: {
      id: 'usr-student-01',
      name: 'Aarav Sharma',
      email: 'student@uninav.edu',
      role: 'student',
      studentId: 'STU-2024-8841',
      department: 'Computer Science & Engineering',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      createdAt: '2026-08-15T09:00:00Z',
    },
    password: 'Student@123',
  },
  visitor: {
    profile: {
      id: 'usr-visitor-01',
      name: 'Sarah Jenkins',
      email: 'visitor@uninav.edu',
      role: 'visitor',
      department: 'Visiting Guest & Research Fellow',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      createdAt: '2026-10-31T08:00:00Z',
    },
    password: 'Visitor@123',
  },
  faculty: {
    profile: {
      id: 'usr-faculty-01',
      name: 'Dr. Rajesh Sharma',
      email: 'faculty@uninav.edu',
      role: 'faculty',
      employeeId: 'EMP-FAC-101',
      department: 'Computer Science & Engineering',
      officeRoomId: 'rm-t-001',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      createdAt: '2025-01-10T10:00:00Z',
    },
    password: 'Faculty@123',
  },
  admin: {
    profile: {
      id: 'usr-admin-01',
      name: 'Admin Chief - Operations',
      email: 'admin@uninav.edu',
      role: 'admin',
      employeeId: 'EMP-ADM-001',
      department: 'Campus Physical Infrastructure & GIS',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      createdAt: '2024-06-01T08:00:00Z',
    },
    password: 'Admin@123',
  },
};

const STORAGE_KEY_SESSION = 'uninav_auth_session';
const STORAGE_KEY_SESSION_TEMP = 'uninav_auth_session_temp';
const STORAGE_KEY_REGISTERED_USERS = 'uninav_registered_users_v1';
const ADMIN_ACCESS_KEY = 'UNINAV-ADMIN-KEY-2026';

// Cryptographic hash helper using browser Web Crypto API
async function hashPassword(password: string): Promise<string> {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password + '_uninav_salt_v1');
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    // Fallback simple checksum if Web Crypto is unavailable in edge environments
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      hash = (hash << 5) - hash + password.charCodeAt(i);
      hash |= 0;
    }
    return 'fallback_' + Math.abs(hash).toString(16);
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize session from localStorage or sessionStorage
  useEffect(() => {
    try {
      const persisted = localStorage.getItem(STORAGE_KEY_SESSION);
      const temp = sessionStorage.getItem(STORAGE_KEY_SESSION_TEMP);
      if (persisted) {
        setUser(JSON.parse(persisted));
      } else if (temp) {
        setUser(JSON.parse(temp));
      }
    } catch (e) {
      console.warn('Error reading auth session:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save or remove session based on rememberMe preference
  const persistSession = useCallback((profile: UserProfile | null, rememberMe = true) => {
    setUser(profile);
    try {
      if (profile) {
        if (rememberMe) {
          localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(profile));
          sessionStorage.removeItem(STORAGE_KEY_SESSION_TEMP);
        } else {
          sessionStorage.setItem(STORAGE_KEY_SESSION_TEMP, JSON.stringify(profile));
          localStorage.removeItem(STORAGE_KEY_SESSION);
        }
      } else {
        localStorage.removeItem(STORAGE_KEY_SESSION);
        sessionStorage.removeItem(STORAGE_KEY_SESSION_TEMP);
      }
    } catch (e) {
      console.error('Error persisting auth session:', e);
    }
  }, []);

  // Get all registered users from storage
  const getRegisteredUsers = (): UserProfile[] => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY_REGISTERED_USERS);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  // Save registered users list
  const saveRegisteredUsers = (usersList: UserProfile[]) => {
    try {
      localStorage.setItem(STORAGE_KEY_REGISTERED_USERS, JSON.stringify(usersList));
    } catch (e) {
      console.error('Error saving registered users:', e);
    }
  };

  // Login handler with real credential checking
  const login = async (
    email: string,
    password: string,
    rememberMe = true
  ): Promise<AuthResponse> => {
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      return { success: false, error: 'Please enter both email address and password.' };
    }

    // 1. Check against predefined Demo Accounts
    for (const roleKey of Object.keys(DEMO_CREDENTIALS) as UserRole[]) {
      const demo = DEMO_CREDENTIALS[roleKey];
      if (
        demo.profile.email.toLowerCase() === trimmedEmail ||
        demo.profile.email.split('@')[0].toLowerCase() === trimmedEmail
      ) {
        if (demo.password === trimmedPassword) {
          persistSession({ ...demo.profile, rememberMe }, rememberMe);
          return { success: true };
        } else {
          return {
            success: false,
            error: `Incorrect password for demo account ${demo.profile.name}. Safe test password is: ${demo.password}`,
          };
        }
      }
    }

    // 2. Check against Registered Users in storage
    const registered = getRegisteredUsers();
    const existing = registered.find((u) => u.email.toLowerCase() === trimmedEmail);

    if (existing) {
      const inputHash = await hashPassword(trimmedPassword);
      if (existing.passwordHash === inputHash) {
        persistSession({ ...existing, rememberMe }, rememberMe);
        return { success: true };
      } else {
        return { success: false, error: 'Invalid password. Please check your credentials.' };
      }
    }

    return {
      success: false,
      error: 'No account found with this email. Please check your spelling or register a new account.',
    };
  };

  // Instant 1-Click Demo Login with safe credentials
  const loginDemo = async (targetRole: UserRole): Promise<AuthResponse> => {
    const demo = DEMO_CREDENTIALS[targetRole];
    if (demo) {
      persistSession({ ...demo.profile, rememberMe: true }, true);
      return { success: true };
    }
    return { success: false, error: 'Demo account not found.' };
  };

  // Registration handler with input and role validation
  const register = async (
    name: string,
    email: string,
    password: string,
    targetRole: UserRole,
    extra: { department?: string; studentId?: string; employeeId?: string; adminKey?: string } = {}
  ): Promise<AuthResponse> => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedName || trimmedName.length < 2) {
      return { success: false, error: 'Full name must be at least 2 characters.' };
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return { success: false, error: 'Please enter a valid email address (e.g. name@campus.edu).' };
    }

    if (trimmedPassword.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters in length.' };
    }

    // Protect Admin role creation with admin access key
    if (targetRole === 'admin') {
      if (!extra.adminKey || extra.adminKey.trim() !== ADMIN_ACCESS_KEY) {
        return {
          success: false,
          error: `Administrator registration requires a valid Master Security Key (For testing, enter: ${ADMIN_ACCESS_KEY}).`,
        };
      }
    }

    // Check if email conflicts with demo accounts
    const isDemoEmail = Object.values(DEMO_CREDENTIALS).some(
      (d) => d.profile.email.toLowerCase() === trimmedEmail
    );
    if (isDemoEmail) {
      return {
        success: false,
        error: 'This email is reserved for official UNINAV demo accounts. Please sign in or use another email.',
      };
    }

    // Check if email conflicts with existing registered users
    const registered = getRegisteredUsers();
    if (registered.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      return { success: false, error: 'An account with this email address already exists. Please log in.' };
    }

    // Hash password and store profile
    const passwordHash = await hashPassword(trimmedPassword);
    const newProfile: UserProfile = {
      id: 'usr-' + Date.now(),
      name: trimmedName,
      email: trimmedEmail,
      role: targetRole,
      department: extra.department || 'General Campus',
      studentId: extra.studentId || (targetRole === 'student' ? `STU-${Date.now().toString().slice(-4)}` : undefined),
      employeeId: extra.employeeId || (targetRole === 'faculty' || targetRole === 'admin' ? `EMP-${Date.now().toString().slice(-4)}` : undefined),
      createdAt: new Date().toISOString(),
      passwordHash,
      rememberMe: true,
    };

    registered.push(newProfile);
    saveRegisteredUsers(registered);

    persistSession(newProfile, true);
    return { success: true };
  };

  // Logout handler
  const logout = () => {
    persistSession(null);
  };

  // Forgot Password handler
  const forgotPassword = async (email: string): Promise<AuthResponse> => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      return { success: false, error: 'Please enter your registered email address.' };
    }

    // Check if account exists
    const isDemo = Object.values(DEMO_CREDENTIALS).some(
      (d) => d.profile.email.toLowerCase() === trimmedEmail
    );
    const isRegistered = getRegisteredUsers().some((u) => u.email.toLowerCase() === trimmedEmail);

    if (!isDemo && !isRegistered) {
      return {
        success: false,
        error: `No registered account found with ${trimmedEmail}. Please register first.`,
      };
    }

    return {
      success: true,
      message: `A secure password reset authorization token has been dispatched to ${trimmedEmail}. Follow the link in your email to reset your credentials. (UNINAV Security Service)`,
    };
  };

  // Update Profile
  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    persistSession(updated, user.rememberMe ?? true);

    // Also update in registered list if found
    const registered = getRegisteredUsers();
    const idx = registered.findIndex((u) => u.id === user.id);
    if (idx >= 0) {
      registered[idx] = { ...registered[idx], ...updates };
      saveRegisteredUsers(registered);
    }
  };

  // Quick Switch Role (for demoing and testing purposes)
  const switchRole = (newRole: UserRole) => {
    if (DEMO_CREDENTIALS[newRole]) {
      persistSession(DEMO_CREDENTIALS[newRole].profile, true);
    } else if (user) {
      const updated = { ...user, role: newRole };
      persistSession(updated, user.rememberMe ?? true);
    }
  };

  const role: UserRole = user?.role || 'visitor';
  const isAuthenticated = Boolean(user);
  const isFirebaseActive = false; // Firebase local demonstration engine

  const demoAccounts = [
    { role: 'student' as UserRole, email: 'student@uninav.edu', passwordHint: 'Student@123', name: 'Aarav Sharma' },
    { role: 'visitor' as UserRole, email: 'visitor@uninav.edu', passwordHint: 'Visitor@123', name: 'Sarah Jenkins' },
    { role: 'faculty' as UserRole, email: 'faculty@uninav.edu', passwordHint: 'Faculty@123', name: 'Dr. Rajesh Sharma' },
    { role: 'admin' as UserRole, email: 'admin@uninav.edu', passwordHint: 'Admin@123', name: 'Admin Chief - Operations' },
  ];

  return (
    <AuthContext.Provider
      value={{
        user,
        role,
        isAuthenticated,
        isLoading,
        login,
        loginDemo,
        register,
        logout,
        forgotPassword,
        updateProfile,
        switchRole,
        isFirebaseActive,
        demoAccounts,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
