import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Clock,
  Heart,
  QrCode,
  Sparkles,
  Search,
  BookOpen,
  Coffee,
  Users,
  DoorOpen,
  ArrowRight,
  TrendingUp,
  Activity,
  Bell,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';
import { useLanguage } from '../../context/LanguageContext';

export const StudentDashboard: React.FC = () => {
  const { user } = useAuth();
  const { history, favourites, analytics, announcements, rooms } = useCampusData();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const recentHistory = history.slice(0, 4);
  const activeAnnouncements = announcements.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#142D24] via-[#1F513B] to-[#142D24] text-white p-6 sm:p-8 shadow-lg border border-[#10B981]/30">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse" />
            <span>Student Portal • {user?.department || 'Computer Science'}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {user?.name || 'Aarav'}!
          </h2>
          <p className="text-xs sm:text-sm text-[#DCEFE4] leading-relaxed">
            Ready for your next lecture or lab? Search any room, scan nearby QR plaques, or get turn-by-turn guidance.
          </p>

          {/* Quick Search Action */}
          <div className="pt-3 flex flex-wrap gap-2">
            <button
              onClick={() => navigate('/navigator?target=rm-m-101')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold backdrop-blur-md transition cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Central Library</span>
            </button>
            <button
              onClick={() => navigate('/navigator?target=rm-t-002')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold backdrop-blur-md transition cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-[#34D399]" />
              <span>AI & ML Lab</span>
            </button>
            <button
              onClick={() => navigate('/navigator?target=rm-s-001')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold backdrop-blur-md transition cursor-pointer"
            >
              <Coffee className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Student Cafeteria</span>
            </button>
          </div>
        </div>

        {/* Decorative Compass watermark */}
        <Compass
          className="absolute -right-8 -bottom-8 w-64 h-64 text-white/5 pointer-events-none"
          strokeWidth="1"
        />
      </div>

      {/* Real Stored Analytics Counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#DCEFE4] dark:bg-[#142D24] flex items-center justify-center text-[#10B981] shrink-0">
            <Compass className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Total Trips</span>
            <span className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
              {analytics.totalTrips}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-950/40 flex items-center justify-center text-rose-500 shrink-0">
            <Heart className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Favourites</span>
            <span className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
              {favourites.length}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#10B981] shrink-0">
            <DoorOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Free Rooms</span>
            <span className="text-xl font-extrabold text-[#10B981]">
              {analytics.roomAvailability.available} / {rooms.length}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-500 shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Distance Walked</span>
            <span className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
              {analytics.totalMetersWalked}m
            </span>
          </div>
        </div>
      </div>

      {/* Grid: Saved Favourites & Recent Navigation History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Saved Favourites */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-500 fill-current" />
              <span>Saved Favourite Destinations</span>
            </h3>
            <button
              onClick={() => navigate('/favourites')}
              className="text-xs font-bold text-[#10B981] hover:underline"
            >
              View All
            </button>
          </div>

          {favourites.length === 0 ? (
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] py-4 text-center">
              No favourite rooms saved yet. Click the heart icon on any room to save it for quick navigation.
            </p>
          ) : (
            <div className="space-y-2.5">
              {favourites.slice(0, 4).map((fav) => (
                <div
                  key={fav.id}
                  onClick={() => navigate(`/navigator?target=${fav.locationId}`)}
                  className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] hover:bg-[#DCEFE4]/20 dark:hover:bg-[#142D24]/30 flex items-center justify-between transition cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[#DCEFE4] dark:bg-[#142D24] flex items-center justify-center text-[#10B981]">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981]">
                        {fav.name}
                      </h4>
                      <p className="text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                        {fav.buildingName} • {fav.floorName}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#718078] group-hover:text-[#10B981] group-hover:translate-x-1 transition" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Navigation History */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#10B981]" />
              <span>Recent Route History</span>
            </h3>
            <button
              onClick={() => navigate('/history')}
              className="text-xs font-bold text-[#10B981] hover:underline"
            >
              Full History
            </button>
          </div>

          {recentHistory.length === 0 ? (
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] py-4 text-center">
              No trips recorded yet. Use the Indoor Navigator to find routes!
            </p>
          ) : (
            <div className="space-y-2.5">
              {recentHistory.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">
                      {item.fromLocationName} → {item.toLocationName}
                    </p>
                    <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                      {item.date} • {item.distanceMeters}m ({Math.round(item.estimatedSeconds / 60)} min)
                    </span>
                  </div>
                  <button
                    onClick={() =>
                      navigate(
                        `/navigator?start=${item.fromLocationId}&target=${item.toLocationId}`
                      )
                    }
                    className="px-2.5 py-1 rounded-lg bg-[#DCEFE4] dark:bg-[#142D24] text-[#142D24] dark:text-[#34D399] font-bold text-[10px] hover:bg-[#10B981] hover:text-white transition"
                  >
                    Revisit
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Announcements Carousel / List */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-3">
        <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-500" />
          <span>Active Campus Announcements</span>
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {activeAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className={`p-3.5 rounded-xl border ${
                ann.type === 'maintenance'
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200'
                  : ann.type === 'warning'
                  ? 'bg-red-500/10 border-red-500/30 text-red-900 dark:text-red-200'
                  : 'bg-[#DCEFE4]/40 dark:bg-[#142D24]/50 border-[#10B981]/25 text-[#142D24] dark:text-[#F3F7F4]'
              }`}
            >
              <span className="text-[9px] font-bold uppercase tracking-wider block mb-1 opacity-70">
                {ann.author} • {ann.date}
              </span>
              <h4 className="font-bold text-xs mb-1">{ann.title}</h4>
              <p className="text-[11px] opacity-90 leading-relaxed">{ann.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
