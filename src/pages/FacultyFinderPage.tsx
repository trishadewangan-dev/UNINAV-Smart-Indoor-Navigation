import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Navigation,
  MapPin,
  Clock,
  Mail,
  Phone,
  BookOpen,
  Filter,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';

export const FacultyFinderPage: React.FC = () => {
  const { faculty, rooms, buildings, floors } = useCampusData();
  const [search, setSearch] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const navigate = useNavigate();

  const departments = Array.from(new Set(faculty.map((f) => f.department)));

  const filteredFaculty = faculty.filter((f) => {
    const matchesDept = selectedDept === 'all' || f.department === selectedDept;
    const q = search.toLowerCase();
    const matchesSearch =
      f.name.toLowerCase().includes(q) ||
      f.facultyId.toLowerCase().includes(q) ||
      f.designation.toLowerCase().includes(q) ||
      f.department.toLowerCase().includes(q) ||
      f.subjects.some((s) => s.toLowerCase().includes(q));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Users className="w-6 h-6 text-[#10B981]" />
            Faculty & Academic Staff Directory
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Search professors, department heads, research directors, and academic staff office cabins.
          </p>
        </div>

        {/* Search & Department Filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-3 text-[#718078]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID, or subject..."
              className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl pl-8 pr-3 py-1.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />
          </div>

          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-1.5 text-xs font-semibold text-[#142D24] dark:text-[#F3F7F4] focus:outline-none"
          >
            <option value="all">All Departments</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Faculty Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFaculty.map((member) => {
          const room = rooms.find((r) => r.id === member.officeRoomId);
          const building = buildings.find((b) => b.id === member.buildingId);
          const floor = floors.find((f) => f.id === member.floorId);

          return (
            <div
              key={member.id}
              className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition group"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981] transition">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#10B981]">
                      {member.designation}
                    </p>
                    <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                      {member.department}
                    </p>
                  </div>
                  <span
                    className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      member.status === 'available'
                        ? 'bg-[#DCEFE4] text-[#142D24]'
                        : member.status === 'in_meeting'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {member.status.replace('_', ' ')}
                  </span>
                </div>

                {/* Office Location Box */}
                <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] space-y-1 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-[#142D24] dark:text-[#F3F7F4]">
                    <MapPin className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Office: {room ? `${room.number} (${room.name})` : 'Cabin T-001'}</span>
                  </div>
                  <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                    {building?.name} • {floor?.name}
                  </p>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#718078] dark:text-[#A7B5AC] pt-1">
                    <Clock className="w-3 h-3 text-[#10B981]" />
                    <span>Hours: {member.officeHours}</span>
                  </div>
                </div>

                {/* Subjects & Contact */}
                <div className="space-y-1 text-xs text-[#718078] dark:text-[#A7B5AC]">
                  <p className="flex items-center gap-1.5 truncate">
                    <Mail className="w-3 h-3 text-[#10B981]" />
                    <span>{member.email}</span>
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-[#10B981]" />
                    <span>{member.phone}</span>
                  </p>
                  <div className="pt-1 flex flex-wrap gap-1">
                    {member.subjects.slice(0, 2).map((sub, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-[#DCEFE4]/50 dark:bg-[#142D24] text-[#142D24] dark:text-[#DCEFE4]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Find Location CTA */}
              <div className="mt-4 pt-3 border-t border-[#E4EAE5] dark:border-[#304439]">
                <button
                  onClick={() =>
                    room ? navigate(`/navigator?target=${room.id}`) : navigate('/navigator')
                  }
                  className="w-full py-2 px-3 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>FIND LOCATION (Navigate to Office)</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
