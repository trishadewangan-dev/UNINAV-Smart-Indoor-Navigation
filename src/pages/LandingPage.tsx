import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  Navigation,
  QrCode,
  Sparkles,
  ShieldCheck,
  DoorOpen,
  Users,
  Footprints,
  Accessibility,
  ArrowRight,
  ChevronRight,
  Layers,
  MapPin,
  CheckCircle2,
  Download,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCampusData } from '../context/CampusDataContext';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { switchRole } = useAuth();
  const { analytics, buildings, rooms } = useCampusData();

  const handleRoleLaunch = (r: 'student' | 'visitor' | 'faculty' | 'admin') => {
    switchRole(r);
    navigate(`/dashboard/${r}`);
  };

  return (
    <div className="space-y-16 py-4">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#142D24] via-[#1F513B] to-[#142D24] text-white p-8 sm:p-14 border border-[#10B981]/30 shadow-2xl">
        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-xs font-extrabold tracking-wide">
            <Sparkles className="w-4 h-4 text-[#34D399]" />
            <span>AI-POWERED CAMPUS SPATIAL INTELLIGENCE</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            UNINAV – Smart Indoor Navigation System
          </h1>

          <p className="text-base sm:text-lg text-[#DCEFE4] leading-relaxed max-w-2xl">
            Never get lost in academic complexes, research laboratories, hospitals, or multi-wing facilities. High-precision graph pathfinding, physical QR calibration, and Gemini-grounded intelligence.
          </p>

          <div className="pt-3 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate('/navigator')}
              className="px-6 py-3.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white text-sm font-extrabold transition flex items-center gap-2 shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Compass className="w-5 h-5" />
              <span>Launch Live Indoor Navigator</span>
            </button>

            <button
              onClick={() => navigate('/scanner')}
              className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-sm font-bold transition flex items-center gap-2 backdrop-blur-md cursor-pointer"
            >
              <QrCode className="w-5 h-5 text-[#34D399]" />
              <span>Scan QR at Entrance</span>
            </button>
          </div>
        </div>

        {/* Decorative Compass Background Watermark */}
        <Compass
          className="absolute -right-12 -bottom-12 w-96 h-96 text-white/5 pointer-events-none"
          strokeWidth="0.8"
        />
      </section>

      {/* Live Campus Telemetry Ticker */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs text-center space-y-1">
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-semibold">Campus Buildings</span>
          <p className="text-3xl font-black text-[#142D24] dark:text-[#F3F7F4]">{buildings.length}</p>
          <span className="text-[11px] text-[#10B981] font-bold">Multi-Floor Topological Maps</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs text-center space-y-1">
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-semibold">Indexed Rooms & Labs</span>
          <p className="text-3xl font-black text-[#142D24] dark:text-[#F3F7F4]">{rooms.length}</p>
          <span className="text-[11px] text-[#10B981] font-bold">{analytics.roomAvailability.available} Available Now</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs text-center space-y-1">
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-semibold">Active QR Markers</span>
          <p className="text-3xl font-black text-[#10B981]">{analytics.activeQRCount}</p>
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">Physical Calibration Points</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs text-center space-y-1">
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-semibold">Distance Guided</span>
          <p className="text-3xl font-black text-[#142D24] dark:text-[#F3F7F4]">{analytics.totalMetersWalked}m</p>
          <span className="text-[11px] text-[#10B981] font-bold">{analytics.totalTrips} Completed Trips</span>
        </div>
      </section>

      {/* Role Portals Experience */}
      <section className="space-y-6">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#10B981]">
            Tailored Experiences
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#142D24] dark:text-[#F3F7F4]">
            Four Dedicated Role Interfaces
          </h2>
          <p className="text-xs sm:text-sm text-[#718078] dark:text-[#A7B5AC]">
            Select any profile below to explore role-specific permissions, dashboards, and live features.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Student */}
          <div
            onClick={() => handleRoleLaunch('student')}
            className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#DCEFE4] dark:bg-[#142D24] text-[#10B981] flex items-center justify-center font-bold">
                <Footprints className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                Student Portal
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
                Check class timetables, navigate directly to labs, scan corridor QR plaques, and save favourite study pods.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Visitor */}
          <div
            onClick={() => handleRoleLaunch('visitor')}
            className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/40 text-blue-500 flex items-center justify-center font-bold">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                Visitor Experience
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
                Locate auditoriums, visitor passes at reception, parking zones, cafeterias, and emergency security posts.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Faculty */}
          <div
            onClick={() => handleRoleLaunch('faculty')}
            className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center font-bold">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                Faculty & Staff
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
                Manage office hours, update presence status in real time, view scheduled labs, and share cabin locations.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Admin */}
          <div
            onClick={() => handleRoleLaunch('admin')}
            className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition cursor-pointer group"
          >
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-[#10B981] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-lg text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                Administrator
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
                Manage floorplans, adjust corridor crowd weights, generate physical QR codes, and run Admin AI audits.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs font-bold text-[#10B981]">
              <span>Launch Dashboard</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="bg-white dark:bg-[#1C2B23] p-8 sm:p-12 rounded-3xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-8">
        <div className="max-w-2xl space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-wider text-[#10B981]">
            Engineering Highlights
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-[#142D24] dark:text-[#F3F7F4]">
            Built For Real Campus Realities
          </h2>
          <p className="text-xs sm:text-sm text-[#718078] dark:text-[#A7B5AC]">
            Zero fake positioning claims. True multi-floor graph connectivity and crowd intelligence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#718078] dark:text-[#A7B5AC]">
          <div className="p-5 rounded-2xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] space-y-2.5">
            <Compass className="w-6 h-6 text-[#10B981]" />
            <h3 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
              Dijkstra & A* Pathfinding
            </h3>
            <p className="leading-relaxed">
              Computes multi-floor shortest, fastest, less-crowded, and wheelchair-accessible routes with automated stair/elevator transitions.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] space-y-2.5">
            <QrCode className="w-6 h-6 text-[#10B981]" />
            <h3 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
              Browser Camera QR Calibration
            </h3>
            <p className="leading-relaxed">
              Uses real browser camera decoding to identify physical room plaques and set pinpoint indoor starting coordinates.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] space-y-2.5">
            <Sparkles className="w-6 h-6 text-[#10B981]" />
            <h3 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
              Gemini AI BLASTER Assistant
            </h3>
            <p className="leading-relaxed">
              Natural language campus query engine strictly grounded in verified database records. Voice input & text-to-speech enabled.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
