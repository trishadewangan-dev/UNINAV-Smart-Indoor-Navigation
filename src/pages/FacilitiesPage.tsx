import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Layers,
  Search,
  Navigation,
  BookOpen,
  Coffee,
  HeartPulse,
  Shield,
  LifeBuoy,
  DoorOpen,
  Accessibility,
  ArrowUpRight,
  MapPin,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';
import { FacilityCategory } from '../types';

export const FacilitiesPage: React.FC = () => {
  const { facilities, buildings, floors } = useCampusData();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  const categories = [
    { id: 'all', label: 'All Amenities' },
    { id: 'library', label: 'Libraries' },
    { id: 'canteen', label: 'Food & Cafeteria' },
    { id: 'washroom', label: 'Restrooms' },
    { id: 'medical', label: 'Medical & First Aid' },
    { id: 'elevator', label: 'Elevators & Ramps' },
    { id: 'emergency_exit', label: 'Emergency Exits' },
    { id: 'reception', label: 'Reception & Security' },
  ];

  const filteredFacilities = facilities.filter((f) => {
    const matchesCat = selectedCategory === 'all' || f.category === selectedCategory;
    const q = search.toLowerCase();
    const matchesSearch = f.name.toLowerCase().includes(q) || f.description.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Layers className="w-6 h-6 text-[#10B981]" />
            Campus Facility & Amenity Finder
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Instantly pinpoint restrooms, hydration stations, first aid posts, cafeterias, and accessible elevators.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#718078]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search facility name..."
            className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
          />
        </div>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
              selectedCategory === c.id
                ? 'bg-[#10B981] text-white shadow-xs'
                : 'bg-white dark:bg-[#1C2B23] text-[#718078] dark:text-[#A7B5AC] border border-[#E4EAE5] dark:border-[#304439] hover:text-[#17231D]'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Facilities Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFacilities.map((fac) => {
          const building = buildings.find((b) => b.id === fac.buildingId);
          const floor = floors.find((f) => f.id === fac.floorId);

          return (
            <div
              key={fac.id}
              className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition group"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#10B981] bg-[#DCEFE4] dark:bg-[#142D24] px-2.5 py-0.5 rounded-full">
                    {fac.category.replace('_', ' ')}
                  </span>
                  {fac.isAccessible && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                      <Accessibility className="w-3.5 h-3.5" />
                      <span>Accessible</span>
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                    {fac.name}
                  </h3>
                  <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1 leading-relaxed">
                    {fac.description}
                  </p>
                </div>

                <div className="p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] text-xs font-semibold text-[#142D24] dark:text-[#DCEFE4]">
                  <span>
                    {building?.name} • {floor?.name}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439]">
                <button
                  onClick={() => {
                    if (fac.roomId) {
                      navigate(`/navigator?target=${fac.roomId}`);
                    } else {
                      navigate(`/navigator?start=${fac.nodeId}`);
                    }
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Navigate to Facility</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
