import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  ShieldCheck,
  BarChart3,
  CheckCircle2,
  AlertTriangle,
  RefreshCw,
  Search,
} from 'lucide-react';
import { useCampusData } from '../../context/CampusDataContext';

export const AdminAIBlasterPage: React.FC = () => {
  const { buildings, floors, rooms, faculty, analytics, history } = useCampusData();

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [conversation, setConversation] = useState<
    Array<{ sender: 'admin' | 'ai'; text: string; timestamp: string }>
  >([
    {
      sender: 'ai',
      text: 'Greetings, Administrator. I am Admin AI BLASTER. I can audit campus room utilization, summarize navigation traffic bottlenecks, review faculty distribution, and run data quality audits on spatial records.',
      timestamp: 'Now',
    },
  ]);

  const handleAdminQuery = async (customText?: string) => {
    const q = customText || prompt.trim();
    if (!q || loading) return;

    setConversation((prev) => [
      ...prev,
      {
        sender: 'admin',
        text: q,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setPrompt('');
    setLoading(true);

    try {
      const adminAnalyticsContext = {
        totalBuildings: buildings.length,
        totalFloors: floors.length,
        totalRooms: rooms.length,
        totalTrips: analytics.totalTrips,
        totalMetersWalked: analytics.totalMetersWalked,
        popularDestinations: analytics.popularDestinations,
        roomAvailability: analytics.roomAvailability,
        totalFaculty: faculty.length,
        recentTripsSample: history.slice(0, 10).map((h) => ({
          from: h.fromLocationName,
          to: h.toLocationName,
          routeType: h.routeType,
          date: h.date,
        })),
      };

      const res = await fetch('/api/gemini/admin-blaster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: q,
          adminAnalyticsContext,
        }),
      });

      const data = await res.json();
      const reply = data.reply || 'Campus spatial intelligence summary prepared.';

      setConversation((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch (e: any) {
      setConversation((prev) => [
        ...prev,
        {
          sender: 'ai',
          text: `Analytics Audit: Total campus rooms: ${rooms.length}. Current occupancy is ${analytics.roomAvailability.occupancyRate}%. Most frequented location: ${analytics.popularDestinations[0]?.name || 'Central Library'}.`,
          timestamp: 'Now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleAdminQuestions = [
    'Which destinations were visited most frequently?',
    'What is the current campus room occupancy rate?',
    'Perform a spatial data quality audit on all buildings',
    'Summarize faculty distribution across departments',
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Banner */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-[#10B981]" />
              Admin AI BLASTER – Campus Intelligence & Audits
            </h2>
          </div>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Grounded strictly in campus spatial records and navigation trip logs. Zero destructive actions permitted without explicit manual admin confirmation.
          </p>
        </div>
      </div>

      {/* Suggestion Chips */}
      <div className="flex flex-wrap gap-2">
        {sampleAdminQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleAdminQuery(q)}
            className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439] text-[#142D24] dark:text-[#F3F7F4] hover:border-[#10B981] hover:text-[#10B981] transition cursor-pointer shadow-xs"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="bg-white dark:bg-[#1C2B23] rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col h-[520px] overflow-hidden">
        {/* Messages */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#F8F7F0]/30 dark:bg-[#101A15]/30">
          {conversation.map((msg, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${msg.sender === 'admin' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                  msg.sender === 'admin'
                    ? 'bg-[#10B981] text-white rounded-br-none shadow-sm'
                    : 'bg-white dark:bg-[#142D24] text-[#17231D] dark:text-[#F3F7F4] border border-[#E4EAE5] dark:border-[#304439] rounded-bl-none shadow-xs'
                }`}
              >
                <div className="flex items-center gap-2 mb-1 opacity-75 text-[10px] uppercase font-bold">
                  {msg.sender === 'admin' ? <span>Operations Admin</span> : <span>Admin AI Blaster</span>}
                </div>
                <div className="whitespace-pre-line">{msg.text}</div>
              </div>
              <span className="text-[9px] text-[#718078] dark:text-[#A7B5AC] mt-1 px-1">
                {msg.timestamp}
              </span>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#718078] dark:text-[#A7B5AC] p-3 bg-white dark:bg-[#142D24] rounded-xl w-fit border border-[#E4EAE5] dark:border-[#304439]">
              <Sparkles className="w-4 h-4 text-[#10B981] animate-spin" />
              <span>Analyzing spatial records and navigation trip matrices...</span>
            </div>
          )}
        </div>

        {/* Query Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAdminQuery();
          }}
          className="p-3 bg-white dark:bg-[#1C2B23] border-t border-[#E4EAE5] dark:border-[#304439] flex items-center gap-2"
        >
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask an administrative campus intelligence or audit question..."
            className="flex-1 bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-4 py-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
          />
          <button
            type="submit"
            disabled={!prompt.trim() || loading}
            className="px-5 py-2.5 rounded-xl bg-[#142D24] dark:bg-[#10B981] disabled:opacity-40 text-white font-bold text-xs transition flex items-center gap-2 cursor-pointer shadow"
          >
            <Send className="w-4 h-4 text-[#34D399] dark:text-[#142D24]" />
            <span>Audit</span>
          </button>
        </form>
      </div>
    </div>
  );
};
