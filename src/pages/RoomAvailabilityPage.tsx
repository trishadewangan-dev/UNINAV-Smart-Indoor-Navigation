import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DoorOpen,
  Search,
  Filter,
  Navigation,
  CheckCircle2,
  AlertCircle,
  Clock,
  Calendar,
  Users,
  Building2,
  Layers,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';
import { useAuth } from '../context/AuthContext';
import { RoomStatus, RoomType } from '../types';

export const RoomAvailabilityPage: React.FC = () => {
  const { rooms, buildings, floors, saveRoom } = useCampusData();
  const { role } = useAuth();
  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [buildingFilter, setBuildingFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');

  const filteredRooms = rooms.filter((r) => {
    const matchesStatus = statusFilter === 'all' || r.status === statusFilter;
    const matchesBuilding = buildingFilter === 'all' || r.buildingId === buildingFilter;
    const matchesType = typeFilter === 'all' || r.type === typeFilter;
    const q = search.toLowerCase();
    const matchesSearch =
      r.number.toLowerCase().includes(q) ||
      r.name.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q);
    return matchesStatus && matchesBuilding && matchesType && matchesSearch;
  });

  const handleQuickStatusChange = (roomId: string, newStatus: RoomStatus) => {
    const target = rooms.find((r) => r.id === roomId);
    if (target) {
      saveRoom({ ...target, status: newStatus });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <DoorOpen className="w-6 h-6 text-[#10B981]" />
              Real-Time Room Availability & Timetable
            </h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#DCEFE4] dark:bg-[#142D24] text-[#1F513B] dark:text-[#34D399]">
              LIVE DATA
            </span>
          </div>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Browse live occupancy, reserved class schedules, and maintenance statuses across all lecture halls and laboratories.
          </p>
        </div>

        {/* Global Filter Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#718078]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search room..."
              className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#142D24] dark:text-[#F3F7F4] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="available">Available Only</option>
            <option value="occupied">Occupied</option>
            <option value="reserved">Reserved</option>
            <option value="maintenance">Maintenance</option>
          </select>

          <select
            value={buildingFilter}
            onChange={(e) => setBuildingFilter(e.target.value)}
            className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#142D24] dark:text-[#F3F7F4] focus:outline-none"
          >
            <option value="all">All Buildings</option>
            {buildings.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Room Availability Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredRooms.map((room) => {
          const building = buildings.find((b) => b.id === room.buildingId);
          const floor = floors.find((f) => f.id === room.floorId);

          return (
            <div
              key={room.id}
              className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sm px-2.5 py-0.5 rounded-lg bg-[#10B981]/15 text-[#10B981]">
                    {room.number}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                      room.status === 'available'
                        ? 'bg-[#DCEFE4] text-[#142D24]'
                        : room.status === 'occupied'
                        ? 'bg-red-100 text-red-800'
                        : room.status === 'reserved'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {room.status}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                    {room.name}
                  </h3>
                  <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                    {room.department} • Capacity: {room.capacity} seats
                  </p>
                  <p className="text-[11px] font-medium text-[#142D24] dark:text-[#DCEFE4] mt-1">
                    {building?.name} ({floor?.name})
                  </p>
                </div>

                {/* Current Class or Event */}
                {room.currentClassOrEvent && (
                  <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-900 dark:text-amber-200">
                    <span className="font-bold block text-[10px] uppercase">Ongoing Session:</span>
                    <p className="font-semibold text-[11px] mt-0.5">{room.currentClassOrEvent}</p>
                  </div>
                )}

                {/* Facilities List */}
                <div className="flex flex-wrap gap-1 text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                  {room.facilities.map((fac, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                    >
                      {fac}
                    </span>
                  ))}
                </div>

                {/* Quick Status Override for Admins */}
                {role === 'admin' && (
                  <div className="pt-2 border-t border-[#E4EAE5] dark:border-[#304439]">
                    <span className="text-[10px] font-bold text-[#718078] block mb-1">
                      Admin Quick Status Override:
                    </span>
                    <div className="grid grid-cols-4 gap-1 text-[10px] font-bold">
                      {(['available', 'occupied', 'reserved', 'maintenance'] as RoomStatus[]).map(
                        (st) => (
                          <button
                            key={st}
                            onClick={() => handleQuickStatusChange(room.id, st)}
                            className={`py-1 rounded capitalize ${
                              room.status === st
                                ? 'bg-[#10B981] text-white'
                                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                            }`}
                          >
                            {st === 'maintenance' ? 'Maint' : st}
                          </button>
                        )
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439]">
                <button
                  onClick={() => navigate(`/navigator?target=${room.id}`)}
                  className="w-full py-2 px-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate to this Room</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
