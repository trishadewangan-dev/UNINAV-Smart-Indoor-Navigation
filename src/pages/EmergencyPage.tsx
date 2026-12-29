import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldAlert,
  PhoneCall,
  Navigation,
  HeartPulse,
  DoorOpen,
  AlertTriangle,
  Info,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';

export const EmergencyPage: React.FC = () => {
  const { facilities } = useCampusData();
  const navigate = useNavigate();

  const emergencyContacts = [
    { service: 'Campus Control Room & Security', number: '112 / +91 11 2659 1000', note: '24/7 Rapid Response' },
    { service: 'Emergency Medical & Trauma', number: '+91 11 2659 1010', note: 'Doctor & Nurse on duty' },
    { service: 'Campus Fire & Safety Marshal', number: '+91 11 2659 1101', note: 'Direct Dispatch Desk' },
    { service: 'Dean of Students Crisis Cell', number: '+91 11 2659 2200', note: 'Counseling & Support' },
  ];

  const emergencyFacilities = facilities.filter(
    (f) =>
      f.category === 'emergency_exit' ||
      f.category === 'medical' ||
      f.category === 'first_aid' ||
      f.category === 'security'
  );

  return (
    <div className="space-y-6">
      {/* Emergency Alert Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-red-700 to-red-900 text-white p-6 sm:p-8 shadow-xl border border-red-500">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/30 border border-white/20 text-white text-xs font-bold">
            <ShieldAlert className="w-4 h-4 text-red-200 animate-pulse" />
            <span>Campus Emergency & Evacuation Assistance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Safety Guidance & Rapid Exits
          </h2>
          <p className="text-xs sm:text-sm text-red-100 leading-relaxed">
            In an emergency, remain calm. Follow marked green exit signs and illuminated emergency routes. Never use elevators during a fire evacuation drill.
          </p>
        </div>
      </div>

      {/* Quick Action Hotline Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {emergencyContacts.map((c, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-red-200 dark:border-red-900/50 shadow-xs space-y-2"
          >
            <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400 flex items-center justify-center">
              <PhoneCall className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs text-[#142D24] dark:text-[#F3F7F4]">{c.service}</h4>
            <p className="font-mono text-base font-extrabold text-red-600 dark:text-red-400">
              {c.number}
            </p>
            <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC] block">{c.note}</span>
          </div>
        ))}
      </div>

      {/* Emergency Exits and Medical Points */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Rapid Exit & Medical Pins */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <DoorOpen className="w-4 h-4 text-red-600" />
            <span>Verified Emergency Exits & Medical Posts</span>
          </h3>

          <div className="space-y-3">
            {emergencyFacilities.map((fac) => (
              <div
                key={fac.id}
                className="p-3.5 rounded-xl border border-red-100 dark:border-red-950/60 bg-red-50/40 dark:bg-red-950/20 flex items-center justify-between text-xs"
              >
                <div>
                  <h4 className="font-bold text-[#142D24] dark:text-[#F3F7F4]">{fac.name}</h4>
                  <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                    {fac.description}
                  </p>
                </div>
                <button
                  onClick={() =>
                    fac.roomId ? navigate(`/navigator?target=${fac.roomId}`) : navigate(`/navigator?start=${fac.nodeId}`)
                  }
                  className="px-3 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition shadow-xs flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Route There</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Approved Evacuation Procedures */}
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Info className="w-4 h-4 text-[#10B981]" />
            <span>Standard Evacuation Protocols</span>
          </h3>

          <div className="space-y-3 text-xs text-[#17231D] dark:text-[#DCEFE4] leading-relaxed">
            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="font-bold text-[#142D24] dark:text-white block mb-1">
                1. Fire & Smoke Incidents
              </span>
              <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                Trigger the nearest pull station alarm. Do not use elevators under any circumstances. Proceed down the central stairwell to Ground Floor Emergency Exit West or East.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="font-bold text-[#142D24] dark:text-white block mb-1">
                2. Designated Assembly Areas
              </span>
              <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                Assembly Point Alpha is located in the Central Lawn outside Gate 1. Assembly Point Beta is outside the Innovation Courtyard.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
              <span className="font-bold text-[#142D24] dark:text-white block mb-1">
                3. Wheelchair & Mobility Assistance
              </span>
              <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC]">
                Dedicated Area of Rescue Assistance is designated in the stairwell vestibule on Floor 1 and Floor 2 with call intercoms linked to campus security.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
