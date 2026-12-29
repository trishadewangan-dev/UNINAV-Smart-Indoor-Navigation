import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Clock,
  UserCheck,
  Building,
  Calendar,
  CheckCircle2,
  Navigation,
  DoorOpen,
  Bell,
  Save,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCampusData } from '../../context/CampusDataContext';

export const FacultyDashboard: React.FC = () => {
  const { user } = useAuth();
  const { faculty, saveFaculty, rooms, announcements } = useCampusData();
  const navigate = useNavigate();

  // Find faculty profile for currently logged in faculty member
  const currentFaculty =
    faculty.find((f) => f.email === user?.email) || faculty[0];

  const [status, setStatus] = useState(currentFaculty?.status || 'available');
  const [officeHours, setOfficeHours] = useState(
    currentFaculty?.officeHours || 'Mon, Wed, Fri 2:00 PM - 4:00 PM'
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleUpdateAvailability = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentFaculty) {
      saveFaculty({
        ...currentFaculty,
        status: status as any,
        officeHours,
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    }
  };

  const officeRoom = rooms.find((r) => r.id === currentFaculty?.officeRoomId);

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#142D24] via-[#1F513B] to-[#142D24] text-white p-6 sm:p-8 shadow-lg border border-[#10B981]/30">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-xs font-bold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Faculty & Academic Staff Portal</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome, {currentFaculty?.name || user?.name}!
          </h2>
          <p className="text-xs sm:text-sm text-[#DCEFE4]">
            {currentFaculty?.designation} • {currentFaculty?.department}
          </p>

          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={() =>
                currentFaculty?.officeRoomId
                  ? navigate(`/navigator?target=${currentFaculty.officeRoomId}`)
                  : navigate('/navigator')
              }
              className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center gap-2 shadow"
            >
              <Navigation className="w-4 h-4" />
              <span>Show My Office on Indoor Map</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Office & Live Availability Management (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E4EAE5] dark:border-[#304439]">
              <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#10B981]" />
                <span>Office Location & Real-Time Availability</span>
              </h3>
              <span className="text-xs font-bold text-[#10B981] bg-[#DCEFE4] dark:bg-[#142D24] px-2.5 py-1 rounded-full">
                {currentFaculty?.facultyId}
              </span>
            </div>

            <form onSubmit={handleUpdateAvailability} className="space-y-4 text-xs">
              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Designated Office Cabin
                </label>
                <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between font-bold text-[#142D24] dark:text-[#F3F7F4]">
                  <span>
                    {officeRoom ? `${officeRoom.number} - ${officeRoom.name}` : 'Room T-001 (Tech Wing GF)'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      officeRoom ? navigate(`/navigator?target=${officeRoom.id}`) : navigate('/navigator')
                    }
                    className="text-[#10B981] hover:underline text-[11px] font-semibold"
                  >
                    View on Map
                  </button>
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Current Presence Status (Visible to students)
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    { val: 'available', label: 'Available', color: 'bg-emerald-500' },
                    { val: 'in_meeting', label: 'In Meeting', color: 'bg-amber-500' },
                    { val: 'away', label: 'Away / Lab', color: 'bg-blue-500' },
                    { val: 'on_leave', label: 'On Leave', color: 'bg-rose-500' },
                  ].map((s) => (
                    <button
                      key={s.val}
                      type="button"
                      onClick={() => setStatus(s.val as any)}
                      className={`p-2.5 rounded-xl border flex items-center gap-2 font-bold transition cursor-pointer ${
                        status === s.val
                          ? 'border-[#10B981] bg-[#DCEFE4] dark:bg-[#142D24] text-[#142D24] dark:text-[#34D399]'
                          : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078]'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${s.color}`} />
                      <span>{s.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Weekly Student Consultation Hours
                </label>
                <input
                  type="text"
                  value={officeHours}
                  onChange={(e) => setOfficeHours(e.target.value)}
                  placeholder="e.g. Mon, Wed, Fri 2:00 PM - 4:00 PM"
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                {savedSuccess && (
                  <span className="text-xs font-bold text-[#10B981] flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    Status updated in campus directory!
                  </span>
                )}
                <button
                  type="submit"
                  className="ml-auto px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Availability</span>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Assigned Subjects & Quick Room Checker (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-3">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Calendar className="w-4 h-4 text-[#10B981]" />
              <span>Assigned Courses & Laboratories</span>
            </h3>

            <div className="space-y-2">
              {currentFaculty?.subjects.map((sub, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] text-xs font-semibold text-[#142D24] dark:text-[#F3F7F4] flex items-center justify-between"
                >
                  <span>{sub}</span>
                  <button
                    onClick={() => navigate('/navigator?search=' + encodeURIComponent(sub))}
                    className="text-[#10B981] text-[11px] hover:underline"
                  >
                    Locate Lab
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
