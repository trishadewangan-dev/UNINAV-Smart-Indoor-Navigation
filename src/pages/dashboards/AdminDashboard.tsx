import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Building2,
  Layers,
  DoorOpen,
  Users,
  Compass,
  QrCode,
  BarChart3,
  Sparkles,
  Download,
  Upload,
  AlertTriangle,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import { useCampusData } from '../../context/CampusDataContext';

export const AdminDashboard: React.FC = () => {
  const { buildings, floors, rooms, nodes, edges, faculty, qrLocations, analytics, resetToFactory } =
    useCampusData();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Admin Executive Header */}
      <div className="rounded-3xl bg-gradient-to-r from-[#142D24] via-[#1F513B] to-[#142D24] text-white p-6 sm:p-8 shadow-lg border border-[#10B981]/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Campus Operations & Infrastructure Authority</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Admin Campus Intelligence Center
            </h2>
            <p className="text-xs sm:text-sm text-[#DCEFE4]">
              Comprehensive oversight of physical spatial infrastructure, graph pathfinding topology, QR plaques, and occupancy rates.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
            <button
              onClick={() => navigate('/admin/manage')}
              className="px-4 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-2 shadow cursor-pointer"
            >
              <Building2 className="w-4 h-4" />
              <span>Open Control Center</span>
            </button>
            <button
              onClick={() => navigate('/admin/ai-blaster')}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition flex items-center justify-center gap-2 backdrop-blur-md cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#34D399]" />
              <span>Admin AI BLASTER</span>
            </button>
          </div>
        </div>
      </div>

      {/* Real Stored Inventory Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Buildings</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{buildings.length}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Floors</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{floors.length}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Total Rooms</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{rooms.length}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Waypoints</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{nodes.length}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Walk Edges</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{edges.length}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] font-medium block">Active QRs</span>
          <span className="text-2xl font-black text-[#10B981]">{analytics.activeQRCount}</span>
        </div>
      </div>

      {/* Analytics Insights: Room Occupancy & Popular Destinations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Room Utilization */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <DoorOpen className="w-4 h-4 text-[#10B981]" />
              <span>Campus Room Occupancy Audit</span>
            </h3>
            <span className="text-xs font-bold text-[#10B981]">
              {analytics.roomAvailability.occupancyRate}% Occupancy
            </span>
          </div>

          <div className="space-y-3">
            {/* Progress bar */}
            <div className="w-full h-3 rounded-full bg-[#E4EAE5] dark:bg-[#142D24] overflow-hidden flex">
              <div
                style={{ width: `${(analytics.roomAvailability.available / rooms.length) * 100}%` }}
                className="bg-[#10B981]"
                title="Available"
              />
              <div
                style={{ width: `${(analytics.roomAvailability.occupied / rooms.length) * 100}%` }}
                className="bg-red-500"
                title="Occupied"
              />
              <div
                style={{ width: `${(analytics.roomAvailability.reserved / rooms.length) * 100}%` }}
                className="bg-amber-500"
                title="Reserved"
              />
              <div
                style={{ width: `${(analytics.roomAvailability.maintenance / rooms.length) * 100}%` }}
                className="bg-gray-400"
                title="Maintenance"
              />
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-bold">
                Available: {analytics.roomAvailability.available}
              </div>
              <div className="p-2 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-300 font-bold">
                Occupied: {analytics.roomAvailability.occupied}
              </div>
              <div className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 font-bold">
                Reserved: {analytics.roomAvailability.reserved}
              </div>
              <div className="p-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 font-bold">
                Maint: {analytics.roomAvailability.maintenance}
              </div>
            </div>
          </div>
        </div>

        {/* Most Navigated Destinations */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-[#10B981]" />
              <span>Most Visited Destinations (Trip History)</span>
            </h3>
            <span className="text-xs text-[#718078] dark:text-[#A7B5AC]">
              {analytics.totalTrips} Total Trips Recorded
            </span>
          </div>

          <div className="space-y-2">
            {analytics.popularDestinations.length === 0 ? (
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] py-4 text-center">
                Trips are computed in real time from the stored history log.
              </p>
            ) : (
              analytics.popularDestinations.map((dest, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between text-xs"
                >
                  <span className="font-bold text-[#142D24] dark:text-[#F3F7F4]">{dest.name}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#10B981]/15 text-[#10B981] font-bold">
                    {dest.count} visits
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Quick Admin Actions */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
            Data Topology & Reset Utility
          </h4>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
            Restore initial verified Apex Institute campus maps and research nodes at any time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (confirm('Reset campus database to factory demonstration state?')) {
                resetToFactory();
                alert('Campus spatial records restored to factory defaults!');
              }
            }}
            className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Demo Campus</span>
          </button>
          <button
            onClick={() => navigate('/admin/manage')}
            className="px-4 py-2 rounded-xl bg-[#142D24] dark:bg-[#10B981] text-white text-xs font-bold hover:opacity-90 transition cursor-pointer"
          >
            Manage Data & Import/Export
          </button>
        </div>
      </div>
    </div>
  );
};
