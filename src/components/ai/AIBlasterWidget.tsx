import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles,
  MessageSquare,
  X,
  Send,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Navigation,
  RefreshCw,
  AlertCircle,
  Compass,
} from 'lucide-react';
import { useCampusData } from '../../context/CampusDataContext';
import { useLanguage } from '../../context/LanguageContext';
import { useNavigate } from 'react-router-dom';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  directDestination?: {
    id: string;
    name: string;
    buildingId: string;
    floorId: string;
  } | null;
  isFallback?: boolean;
}

export const AIBlasterWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'assistant',
      text: 'Hello! I am AI BLASTER, your UNINAV campus guide. Ask me where any room, lab, department, or faculty office is, or ask for accessible routes!',
      timestamp: 'Just now',
    },
  ]);

  const { buildings, floors, rooms, faculty, facilities } = useCampusData();
  const { language, speakText } = useLanguage();
  const navigate = useNavigate();
  const chatBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Voice recognition via Web Speech API
  const handleToggleVoice = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert('Speech recognition is not supported in this browser. Please use Chrome, Edge, or Safari.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onend = () => setIsListening(false);
      recognition.onerror = () => setIsListening(false);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        handleSend(transcript);
      };

      recognition.start();
    } catch (e) {
      console.warn('Speech recognition error:', e);
      setIsListening(false);
    }
  };

  const handleSend = async (customPrompt?: string) => {
    const textToSend = customPrompt || input.trim();
    if (!textToSend || loading) return;

    const userMsg: ChatMessage = {
      id: 'user-' + Date.now(),
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Build real campus context to ground the Gemini prompt
      const campusContext = {
        buildings: buildings.map((b) => ({ id: b.id, name: b.name, code: b.code })),
        rooms: rooms.map((r) => ({
          id: r.id,
          number: r.number,
          name: r.name,
          buildingId: r.buildingId,
          floorId: r.floorId,
          department: r.department,
          status: r.status,
          capacity: r.capacity,
        })),
        faculty: faculty.map((f) => ({
          name: f.name,
          department: f.department,
          officeRoomId: f.officeRoomId,
          status: f.status,
        })),
        facilities: facilities.map((fc) => ({
          name: fc.name,
          category: fc.category,
          buildingId: fc.buildingId,
        })),
      };

      const res = await fetch('/api/gemini/blaster', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToSend,
          campusContext,
          language,
        }),
      });

      const data = await res.json();
      const replyText = data.reply || data.fallbackReply || 'I am ready to help you locate any room on campus.';

      const botMsg: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        directDestination: data.directDestination,
        isFallback: Boolean(data.fallback),
      };

      setMessages((prev) => [...prev, botMsg]);

      if (autoSpeak) {
        speakText(replyText);
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: 'bot-err-' + Date.now(),
          sender: 'assistant',
          text: 'Currently unable to connect to Gemini API. Please browse rooms directly via the Campus Directory or Indoor Navigator.',
          timestamp: 'Now',
          isFallback: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sampleQuestions = [
    'Where is the Central Library?',
    'Find AI & Machine Learning Lab',
    'Where is the Dean office?',
    'Nearest accessible washroom?',
    'Where can I eat lunch?',
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#142D24] dark:bg-[#10B981] text-white shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 border-2 border-[#10B981]/50 cursor-pointer group"
        title="Open AI BLASTER Assistant"
      >
        <Sparkles className="w-5 h-5 text-[#34D399] dark:text-[#142D24] animate-spin" style={{ animationDuration: '8s' }} />
        <span className="font-bold text-sm tracking-wide">AI BLASTER</span>
      </button>

      {/* Slide-out / Pop-up Chat Window */}
      {isOpen && (
        <div className="fixed bottom-22 right-6 z-50 w-[92vw] sm:w-[420px] h-[550px] max-h-[80vh] flex flex-col rounded-3xl bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439] shadow-2xl overflow-hidden animate-in fade-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-[#142D24] text-white">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#10B981]/25 flex items-center justify-center text-[#34D399]">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-bold text-sm">AI BLASTER Assistant</h3>
                <p className="text-[10px] text-[#A7B5AC]">Campus Knowledge Grounded</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setAutoSpeak((v) => !v)}
                title={autoSpeak ? 'Mute Speech' : 'Enable Voice Answers'}
                className={`p-1.5 rounded-lg transition ${autoSpeak ? 'text-[#34D399] bg-white/10' : 'text-[#A7B5AC] hover:text-white'}`}
              >
                {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              <button
                onClick={() =>
                  setMessages([
                    {
                      id: 'cleared',
                      sender: 'assistant',
                      text: 'Conversation reset. How can I assist your navigation?',
                      timestamp: 'Now',
                    },
                  ])
                }
                title="Clear Chat"
                className="p-1.5 rounded-lg text-[#A7B5AC] hover:text-white transition"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-[#A7B5AC] hover:text-white transition ml-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick suggestions pills */}
          <div className="px-4 py-2 bg-[#F8F7F0] dark:bg-[#101A15] border-b border-[#E4EAE5] dark:border-[#304439] flex gap-2 overflow-x-auto no-scrollbar">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="shrink-0 text-[11px] font-medium px-2.5 py-1 rounded-full bg-white dark:bg-[#1C2B23] border border-[#E4EAE5] dark:border-[#304439] text-[#142D24] dark:text-[#F3F7F4] hover:border-[#10B981] hover:text-[#10B981] transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Messages list */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-[#F8F7F0]/40 dark:bg-[#101A15]/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed shadow-sm ${
                    m.sender === 'user'
                      ? 'bg-[#10B981] text-white rounded-br-none'
                      : 'bg-white dark:bg-[#1C2B23] text-[#17231D] dark:text-[#F3F7F4] border border-[#E4EAE5] dark:border-[#304439] rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>

                  {/* Direct Destination Action if matched */}
                  {m.directDestination && (
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        navigate(`/navigator?target=${m.directDestination?.id}`);
                      }}
                      className="mt-2.5 w-full flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-xl bg-[#142D24] hover:bg-[#1F513B] text-white font-bold text-[11px] transition shadow"
                    >
                      <Navigation className="w-3.5 h-3.5 text-[#34D399]" />
                      Navigate to {m.directDestination.name}
                    </button>
                  )}
                </div>
                <span className="text-[9px] text-[#718078] dark:text-[#A7B5AC] mt-1 px-1">
                  {m.timestamp}
                </span>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-[#718078] dark:text-[#A7B5AC] p-2 bg-white dark:bg-[#1C2B23] rounded-xl w-fit">
                <Sparkles className="w-3.5 h-3.5 text-[#10B981] animate-spin" />
                <span>AI BLASTER is consulting campus records...</span>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-[#1C2B23] border-t border-[#E4EAE5] dark:border-[#304439] flex items-center gap-2"
          >
            <button
              type="button"
              onClick={handleToggleVoice}
              className={`p-2 rounded-xl transition ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'bg-[#DCEFE4] dark:bg-[#142D24] text-[#142D24] dark:text-[#34D399] hover:opacity-80'
              }`}
              title="Voice Input"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about any room, lab, or directions..."
              className="flex-1 bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-2 text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />

            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2 rounded-xl bg-[#10B981] disabled:opacity-40 text-white hover:bg-[#059669] transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
