import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  History,
  Search,
  Trash2,
  Navigation,
  Clock,
  MapPin,
  Calendar,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Filter,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';
import { RoutePreference } from '../types';

export const NavigationHistoryPage: React.FC = () => {
  const { history, deleteHistoryItem, clearHistory } = useCampusData();
  const [search, setSearch] = useState('');
  const [routeTypeFilter, setRouteTypeFilter] = useState<string>('all');
  const navigate = useNavigate();

  const filteredHistory = history.filter((item) => {
    const matchesRoute = routeTypeFilter === 'all' || item.routeType === routeTypeFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      item.fromLocationName.toLowerCase().includes(q) ||
      item.toLocationName.toLowerCase().includes(q) ||
      item.date.toLowerCase().includes(q);
    return matchesRoute && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <History className="w-6 h-6 text-[#10B981]" />
            Personal Navigation History
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Search past indoor routes, revisit destinations, or inspect travel durations.
          </p>
        </div>

        {/* Clear & Search */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#718078]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search history..."
              className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <select
            value={routeTypeFilter}
            onChange={(e) => setRouteTypeFilter(e.target.value)}
            className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#142D24] dark:text-[#F3F7F4] focus:outline-none"
          >
            <option value="all">All Route Types</option>
            <option value="shortest">Shortest</option>
            <option value="fastest">Fastest</option>
            <option value="less_crowded">Less Crowded</option>
            <option value="wheelchair">Wheelchair Accessible</option>
          </select>

          {history.length > 0 && (
            <button
              onClick={() => {
                if (confirm('Clear all navigation history records?')) clearHistory();
              }}
              className="px-3 py-1.5 rounded-xl border border-red-300 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear History</span>
            </button>
          )}
        </div>
      </div>

      {/* History Log Table */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
        {filteredHistory.length === 0 ? (
          <div className="py-12 text-center space-y-3">
            <History className="w-12 h-12 text-[#718078] mx-auto opacity-50" />
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
              No navigation records found. Calculate a route in the Indoor Navigator to record your journeys!
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8F7F0] dark:bg-[#101A15] text-[#718078] dark:text-[#A7B5AC] font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3 rounded-l-xl">From / To Route</th>
                  <th className="p-3">Route Preference</th>
                  <th className="p-3">Distance & Time</th>
                  <th className="p-3">Date Recorded</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE5] dark:divide-[#304439]">
                {filteredHistory.map((item) => (
                  <tr key={item.id} className="hover:bg-[#F8F7F0]/60 dark:hover:bg-[#101A15]/40 transition">
                    <td className="p-3">
                      <div className="font-bold text-[#142D24] dark:text-[#F3F7F4]">
                        {item.fromLocationName} → {item.toLocationName}
                      </div>
                    </td>
                    <td className="p-3">
                      <span className="capitalize px-2 py-0.5 rounded-md bg-[#DCEFE4] dark:bg-[#142D24] text-[#142D24] dark:text-[#34D399] font-bold text-[10px]">
                        {item.routeType?.replace('_', ' ') || 'standard'}
                      </span>
                    </td>
                    <td className="p-3 font-semibold text-[#142D24] dark:text-[#F3F7F4]">
                      {item.distanceMeters}m ({Math.round(item.estimatedSeconds / 60)} min)
                    </td>
                    <td className="p-3 text-[#718078] dark:text-[#A7B5AC]">{item.date}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === 'completed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-2">
                      <button
                        onClick={() =>
                          navigate(
                            `/navigator?start=${item.fromLocationId}&target=${item.toLocationId}`
                          )
                        }
                        className="px-2.5 py-1 rounded-lg bg-[#10B981] hover:bg-[#059669] text-white font-bold text-[11px] transition shadow-xs cursor-pointer inline-flex items-center gap-1"
                      >
                        <Navigation className="w-3 h-3" />
                        <span>Revisit</span>
                      </button>
                      <button
                        onClick={() => deleteHistoryItem(item.id)}
                        className="p-1 rounded text-red-500 hover:text-red-700"
                        title="Delete Record"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
