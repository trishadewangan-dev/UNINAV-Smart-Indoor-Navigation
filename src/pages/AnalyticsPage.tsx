import React from 'react';
import {
  BarChart3,
  TrendingUp,
  Compass,
  QrCode,
  DoorOpen,
  Building2,
  Users,
  Footprints,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';

export const AnalyticsPage: React.FC = () => {
  const { analytics, history, rooms, buildings, qrLocations } = useCampusData();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <BarChart3 className="w-6 h-6 text-[#10B981]" />
              Campus Spatial Intelligence & Usage Analytics
            </h2>
          </div>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Real metrics calculated live from stored navigation trips, physical QR check-ins, and room inventory records.
          </p>
        </div>
      </div>

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-[#DCEFE4] dark:bg-[#142D24] flex items-center justify-center text-[#10B981] mb-2">
            <Compass className="w-5 h-5" />
          </div>
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Total Navigation Trips</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{analytics.totalTrips}</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center text-[#10B981] mb-2">
            <Footprints className="w-5 h-5" />
          </div>
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Total Distance Guided</span>
          <span className="text-2xl font-black text-[#10B981]">{analytics.totalMetersWalked}m</span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center text-amber-500 mb-2">
            <DoorOpen className="w-5 h-5" />
          </div>
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Occupancy Rate</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">
            {analytics.roomAvailability.occupancyRate}%
          </span>
        </div>

        <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 flex items-center justify-center text-blue-500 mb-2">
            <QrCode className="w-5 h-5" />
          </div>
          <span className="text-xs text-[#718078] dark:text-[#A7B5AC] font-medium block">Active QR Markers</span>
          <span className="text-2xl font-black text-[#142D24] dark:text-[#F3F7F4]">{analytics.activeQRCount}</span>
        </div>
      </div>

      {/* Popular Destinations and Route Mode Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Frequented Places */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#10B981]" />
            <span>Top Navigated Destinations</span>
          </h3>

          <div className="space-y-3">
            {analytics.popularDestinations.map((dest, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-bold text-[#142D24] dark:text-[#F3F7F4]">
                  <span>{dest.name}</span>
                  <span className="text-[#10B981]">{dest.count} trips</span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#E4EAE5] dark:bg-[#142D24] overflow-hidden">
                  <div
                    className="h-full bg-[#10B981] rounded-full"
                    style={{
                      width: `${Math.min(100, (dest.count / (analytics.totalTrips || 1)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Route Preference Breakdown */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#10B981]" />
            <span>Preferred Navigation Route Modes</span>
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="text-[#718078] dark:text-[#A7B5AC] block mb-1">Shortest Distance</span>
              <span className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
                {analytics.routeTypeBreakdown.shortest || 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="text-[#718078] dark:text-[#A7B5AC] block mb-1">Fastest Transition</span>
              <span className="text-xl font-extrabold text-amber-500">
                {analytics.routeTypeBreakdown.fastest || 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="text-[#718078] dark:text-[#A7B5AC] block mb-1">Less Crowded</span>
              <span className="text-xl font-extrabold text-blue-500">
                {analytics.routeTypeBreakdown.less_crowded || 0}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="text-[#718078] dark:text-[#A7B5AC] block mb-1">Wheelchair Accessible</span>
              <span className="text-xl font-extrabold text-[#10B981]">
                {analytics.routeTypeBreakdown.wheelchair || 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
