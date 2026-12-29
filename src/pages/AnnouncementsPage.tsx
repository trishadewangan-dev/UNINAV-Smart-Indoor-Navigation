import React, { useState } from 'react';
import {
  Bell,
  Plus,
  Trash2,
  AlertTriangle,
  Info,
  Wrench,
  ShieldAlert,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';
import { useAuth } from '../context/AuthContext';
import { Announcement, UserRole } from '../types';

export const AnnouncementsPage: React.FC = () => {
  const { announcements, saveAnnouncement, deleteAnnouncement } = useCampusData();
  const { role, user } = useAuth();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<Announcement['type']>('info');

  const handleCreateAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newAnn: Announcement = {
      id: 'ann-' + Date.now(),
      title: title.trim(),
      content: content.trim(),
      type,
      targetRoles: ['student', 'visitor', 'faculty', 'admin'],
      date: new Date().toISOString().split('T')[0],
      author: user?.name || 'Campus Operations',
      active: true,
    };

    saveAnnouncement(newAnn);
    setTitle('');
    setContent('');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <Bell className="w-6 h-6 text-[#10B981]" />
            Campus Notices & Announcements
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Safety drills, laboratory maintenance schedules, and building operation notices.
          </p>
        </div>

        {role === 'admin' && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition shadow-xs cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Publish Notice</span>
          </button>
        )}
      </div>

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((ann) => (
          <div
            key={ann.id}
            className={`p-5 rounded-2xl border transition shadow-xs ${
              ann.type === 'emergency'
                ? 'bg-red-500/10 border-red-500/30'
                : ann.type === 'maintenance'
                ? 'bg-amber-500/10 border-amber-500/30'
                : ann.type === 'warning'
                ? 'bg-orange-500/10 border-orange-500/30'
                : 'bg-white dark:bg-[#1C2B23] border-[#E4EAE5] dark:border-[#304439]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    ann.type === 'emergency' || ann.type === 'warning'
                      ? 'bg-red-500 text-white'
                      : ann.type === 'maintenance'
                      ? 'bg-amber-500 text-white'
                      : 'bg-[#DCEFE4] dark:bg-[#142D24] text-[#10B981]'
                  }`}
                >
                  {ann.type === 'maintenance' ? (
                    <Wrench className="w-4 h-4" />
                  ) : ann.type === 'emergency' || ann.type === 'warning' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Info className="w-4 h-4" />
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-black/5 dark:bg-white/10">
                      {ann.type}
                    </span>
                    <span className="text-xs text-[#718078] dark:text-[#A7B5AC]">
                      {ann.author} • {ann.date}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4]">
                    {ann.title}
                  </h3>
                  <p className="text-xs text-[#17231D] dark:text-[#DCEFE4] mt-1.5 leading-relaxed">
                    {ann.content}
                  </p>
                </div>
              </div>

              {role === 'admin' && (
                <button
                  onClick={() => deleteAnnouncement(ann.id)}
                  className="p-1.5 rounded-lg text-red-500 hover:bg-red-100 dark:hover:bg-red-950/40 transition"
                  title="Delete Announcement"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Admin Publish Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1C2B23] p-6 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-2xl space-y-4">
            <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4]">
              Publish Campus Announcement
            </h3>

            <form onSubmit={handleCreateAnnouncement} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#718078] block mb-1">Notice Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Scheduled Power Maintenance"
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-[#718078] block mb-1">Notice Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                >
                  <option value="info">General Info</option>
                  <option value="warning">Safety Warning</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="emergency">Emergency Alert</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-[#718078] block mb-1">Announcement Body</label>
                <textarea
                  rows={4}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Provide complete details..."
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#E4EAE5] text-[#718078]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-bold"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
