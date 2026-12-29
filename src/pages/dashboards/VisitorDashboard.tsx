import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  QrCode,
  ShieldAlert,
  Coffee,
  HelpCircle,
  Building2,
  PhoneCall,
  Search,
  ArrowRight,
  Info,
  Layers,
} from 'lucide-react';
import { useCampusData } from '../../context/CampusDataContext';

export const VisitorDashboard: React.FC = () => {
  const { facilities, buildings, qrLocations } = useCampusData();
  const navigate = useNavigate();

  const visitorPoints = [
    { title: 'Main Reception & Helpdesk', room: 'M-003', building: 'Main Academic Block (GF)', id: 'rm-m-003' },
    { title: 'Campus Cafeteria & Food', room: 'SC-001', building: 'Student Center (GF)', id: 'rm-s-001' },
    { title: 'Campus Medical & First Aid', room: 'M-005', building: 'Main Academic Block (GF)', id: 'rm-m-005' },
    { title: 'Central University Library', room: 'M-101', building: 'Main Academic Block (1F)', id: 'rm-m-101' },
  ];

  return (
    <div className="space-y-6">
      {/* Visitor Welcome Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-[#142D24] to-[#1F513B] text-white p-6 sm:p-8 shadow-lg border border-[#10B981]/30">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#34D399] text-xs font-bold">
            <Info className="w-3.5 h-3.5" />
            <span>Visitor & Guest Experience Center</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome to Apex Institute Campus!
          </h2>
          <p className="text-xs sm:text-sm text-[#DCEFE4] leading-relaxed">
            Need help finding an auditorium, conference room, or executive office? UNINAV provides step-by-step indoor routing without complicated floor plans.
          </p>

          <div className="pt-3 flex flex-wrap gap-2.5">
            <button
              onClick={() => navigate('/scanner')}
              className="px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center gap-2 shadow"
            >
              <QrCode className="w-4 h-4" />
              <span>Scan QR at Entrance</span>
            </button>
            <button
              onClick={() => navigate('/directory')}
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition flex items-center gap-2 backdrop-blur-md"
            >
              <Building2 className="w-4 h-4 text-[#34D399]" />
              <span>Browse All Buildings</span>
            </button>
            <button
              onClick={() => navigate('/emergency')}
              className="px-4 py-2 rounded-xl bg-red-600/80 hover:bg-red-600 text-white text-xs font-bold transition flex items-center gap-2"
            >
              <ShieldAlert className="w-4 h-4" />
              <span>Emergency Help</span>
            </button>
          </div>
        </div>
      </div>

      {/* Visitor Key Destinations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visitorPoints.map((item, idx) => (
          <div
            key={idx}
            onClick={() => navigate(`/navigator?target=${item.id}`)}
            className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] shadow-xs flex flex-col justify-between transition cursor-pointer group"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-[#DCEFE4] dark:bg-[#142D24] text-[#10B981] flex items-center justify-center mb-3">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981]">
                {item.title}
              </h4>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
                Room {item.room} • {item.building}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#10B981]">
              <span>Get Directions</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition" />
            </div>
          </div>
        ))}
      </div>

      {/* Campus Facilities & Visitor Help Tips */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#10B981]" />
              <span>Essential Visitor Amenities</span>
            </h3>
            <button
              onClick={() => navigate('/facilities')}
              className="text-xs font-bold text-[#10B981] hover:underline"
            >
              All Facilities
            </button>
          </div>

          <div className="space-y-2">
            {facilities.slice(0, 5).map((fac) => (
              <div
                key={fac.id}
                onClick={() =>
                  fac.roomId ? navigate(`/navigator?target=${fac.roomId}`) : navigate('/facilities')
                }
                className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] flex items-center justify-between text-xs cursor-pointer group"
              >
                <div>
                  <h4 className="font-bold text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981]">
                    {fac.name}
                  </h4>
                  <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                    {fac.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#718078] group-hover:text-[#10B981]" />
              </div>
            ))}
          </div>
        </div>

        {/* Visitor Guidelines & Emergency Contacts */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-[#10B981]" />
            <span>Important Campus Contacts</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Main Reception & Visitor Pass</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">Gate 1 Main Academic Block</p>
              </div>
              <span className="font-mono font-bold text-[#10B981]">+91 11 2659 1000</span>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Campus Security Control Room</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">24/7 Patrol & Escort Assistance</p>
              </div>
              <span className="font-mono font-bold text-red-600 dark:text-red-400">112 / Ext 8888</span>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between">
              <div>
                <p className="font-bold text-[#142D24] dark:text-[#F3F7F4]">Emergency Medical Center</p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">Room M-005 Doctor on Duty</p>
              </div>
              <span className="font-mono font-bold text-[#10B981]">+91 11 2659 1010</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
