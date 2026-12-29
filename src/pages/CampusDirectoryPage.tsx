import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  Search,
  Navigation,
  DoorOpen,
  Layers,
  MapPin,
  ArrowRight,
  Filter,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';

export const CampusDirectoryPage: React.FC = () => {
  const { buildings, floors, rooms } = useCampusData();
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>('all');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const filteredRooms = rooms.filter((r) => {
    const matchesBuilding = selectedBuildingId === 'all' || r.buildingId === selectedBuildingId;
    const q = search.toLowerCase();
    const matchesSearch =
      r.name.toLowerCase().includes(q) ||
      r.number.toLowerCase().includes(q) ||
      r.department.toLowerCase().includes(q);
    return matchesBuilding && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Building2 className="w-6 h-6 text-[#10B981]" />
            Campus Buildings & Room Directory
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Search all academic departments, faculty complexes, research hubs, and lecture halls.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#718078]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter rooms or departments..."
              className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <select
            value={selectedBuildingId}
            onChange={(e) => setSelectedBuildingId(e.target.value)}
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

      {/* Campus Buildings Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {buildings.map((b) => (
          <div
            key={b.id}
            onClick={() => setSelectedBuildingId(b.id)}
            className={`p-4 rounded-2xl border transition cursor-pointer shadow-xs ${
              selectedBuildingId === b.id
                ? 'bg-[#DCEFE4]/40 dark:bg-[#142D24] border-[#10B981]'
                : 'bg-white dark:bg-[#1C2B23] border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981]'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4]">{b.name}</span>
              <span className="text-xs font-bold font-mono px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981]">
                {b.code}
              </span>
            </div>
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] line-clamp-2">{b.description}</p>
            <div className="mt-3 flex items-center justify-between text-[11px] font-bold text-[#142D24] dark:text-[#DCEFE4]">
              <span>{b.floorsCount} Floors</span>
              <span>{b.totalRooms} Rooms</span>
            </div>
          </div>
        ))}
      </div>

      {/* Rooms Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRooms.map((room) => {
          const building = buildings.find((b) => b.id === room.buildingId);
          const floor = floors.find((f) => f.id === room.floorId);
          return (
            <div
              key={room.id}
              className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981]">
                    {room.number}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                      room.status === 'available'
                        ? 'bg-[#DCEFE4] text-[#142D24]'
                        : room.status === 'occupied'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {room.status}
                  </span>
                </div>
                <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                  {room.name}
                </h4>
                <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
                  {room.department} • Capacity: {room.capacity}
                </p>
                <p className="text-[11px] text-[#142D24] dark:text-[#DCEFE4] mt-1">
                  {building?.name} ({floor?.name})
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between">
                <span className="text-[11px] text-[#718078] dark:text-[#A7B5AC] truncate max-w-[150px]">
                  {room.facilities[0] || 'Standard Tech'}
                </span>
                <button
                  onClick={() => navigate(`/navigator?target=${room.id}`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
