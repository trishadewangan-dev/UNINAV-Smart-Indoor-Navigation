import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  voiceGuidance: boolean;
  setVoiceGuidance: (v: boolean) => void;
  speakText: (text: string) => void;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Brand & Header
    'brand.name': 'UNINAV',
    'brand.tagline': 'Navigate Smarter. Explore Better.',
    'nav.navigator': 'Indoor Navigator',
    'nav.dashboard': 'Dashboard',
    'nav.directory': 'Campus Directory',
    'nav.faculty': 'Faculty Finder',
    'nav.rooms': 'Room Availability',
    'nav.facilities': 'Campus Facilities',
    'nav.scanner': 'QR Scanner',
    'nav.history': 'Navigation History',
    'nav.favourites': 'Saved Favourites',
    'nav.aiBlaster': 'AI BLASTER Assistant',
    'nav.adminBlaster': 'Admin AI BLASTER',
    'nav.announcements': 'Announcements',
    'nav.analytics': 'Reports & Analytics',
    'nav.adminCenter': 'Admin Control Center',
    'nav.emergency': 'Emergency & Safety',
    'nav.settings': 'Settings & Profile',
    'nav.login': 'Log In',
    'nav.logout': 'Sign Out',
    'nav.register': 'Register',

    // Navigator
    'map.selectBuilding': 'Select Building',
    'map.selectFloor': 'Select Floor',
    'map.startLocation': 'Start Location / QR Point',
    'map.destination': 'Destination Room or Facility',
    'map.findRoute': 'Calculate Route',
    'map.clearRoute': 'Clear Route',
    'map.shortest': 'Shortest Route',
    'map.fastest': 'Fastest Route',
    'map.lessCrowded': 'Less Crowded Route',
    'map.wheelchair': 'Wheelchair Accessible',
    'map.turnByTurn': 'Turn-by-Turn Directions',
    'map.distance': 'Total Distance',
    'map.estimatedTime': 'Estimated Time',
    'map.crowdRating': 'Congestion Level',
    'map.zoomIn': 'Zoom In',
    'map.zoomOut': 'Zoom Out',
    'map.resetView': 'Reset View',
    'map.voicePrompt': 'Voice Guidance',
    'map.scanQRStart': 'Scan QR as Start Point',
    'map.switchFloor': 'Switch Floor View',

    // Roles & Dashboard
    'role.student': 'Student',
    'role.visitor': 'Visitor',
    'role.faculty': 'Faculty & Staff',
    'role.admin': 'Administrator',
    'dash.welcome': 'Welcome to UNINAV Campus Intelligence',
    'dash.quickSearch': 'Search rooms, labs, faculties, or washrooms...',
    'dash.totalTrips': 'Total Navigation Trips',
    'dash.savedFavourites': 'Saved Favourites',
    'dash.availableRooms': 'Available Rooms Today',
    'dash.recentScans': 'Recent QR Check-ins',
    'dash.recentHistory': 'Recent Route History',
    'dash.campusStatus': 'Live Campus Status',
    'dash.quickActions': 'Quick Navigation Actions',

    // Scanner
    'qr.startScanner': 'Start Camera Scanner',
    'qr.stopScanner': 'Stop Camera',
    'qr.switchCamera': 'Switch Camera',
    'qr.manualSelect': 'Or Select Starting Point Manually',
    'qr.scanSuccess': 'QR Code Verified! Location detected:',
    'qr.instruction': 'Point camera at any UNINAV physical QR plaque located at building gates and corridors.',

    // Common
    'btn.save': 'Save Changes',
    'btn.cancel': 'Cancel',
    'btn.delete': 'Delete',
    'btn.edit': 'Edit',
    'btn.add': 'Add New',
    'btn.search': 'Search',
    'btn.filter': 'Filter',
    'btn.clear': 'Clear All',
    'btn.navigate': 'Find Location / Navigate',
  },
  hi: {
    // Brand & Header
    'brand.name': 'UNINAV',
    'brand.tagline': 'स्मार्ट नेविगेशन। बेहतर खोज।',
    'nav.navigator': 'इंडोर नेविगेटर',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.directory': 'परिसर निर्देशिका',
    'nav.faculty': 'फैकल्टी खोज',
    'nav.rooms': 'कमरे की उपलब्धता',
    'nav.facilities': 'परिसर सुविधाएं',
    'nav.scanner': 'क्यूआर स्कैनर',
    'nav.history': 'नेविगेशन इतिहास',
    'nav.favourites': 'पसंदीदा स्थान',
    'nav.aiBlaster': 'एआई ब्लास्टर सहायक',
    'nav.adminBlaster': 'एडमिन एआई ब्लास्टर',
    'nav.announcements': 'सूचनाएं और घोषणाएं',
    'nav.analytics': 'रिपोर्ट और एनालिटिक्स',
    'nav.adminCenter': 'प्रशासनिक नियंत्रण केंद्र',
    'nav.emergency': 'आपातकालीन सहायता',
    'nav.settings': 'सेटिंग्स और प्रोफ़ाइल',
    'nav.login': 'लॉग इन',
    'nav.logout': 'लॉग आउट',
    'nav.register': 'पंजीकरण करें',

    // Navigator
    'map.selectBuilding': 'इमारत चुनें',
    'map.selectFloor': 'मंजिल चुनें',
    'map.startLocation': 'प्रस्थान बिंदु / क्यूआर कोड',
    'map.destination': 'गंतव्य कक्ष या सुविधा',
    'map.findRoute': 'रास्ता खोजें',
    'map.clearRoute': 'रास्ता हटाएं',
    'map.shortest': 'सबसे छोटा रास्ता',
    'map.fastest': 'सबसे तेज़ रास्ता',
    'map.lessCrowded': 'कम भीड़ वाला रास्ता',
    'map.wheelchair': 'व्हीलचेयर सुलभ रास्ता',
    'map.turnByTurn': 'मोड़-दर-मोड़ निर्देश',
    'map.distance': 'कुल दूरी',
    'map.estimatedTime': 'अनुमानित समय',
    'map.crowdRating': 'भीड़ का स्तर',
    'map.zoomIn': 'बड़ा करें',
    'map.zoomOut': 'छोटा करें',
    'map.resetView': 'दृश्य रीसेट करें',
    'map.voicePrompt': 'आवाज़ मार्गदर्शन',
    'map.scanQRStart': 'प्रस्थान हेतु क्यूआर स्कैन करें',
    'map.switchFloor': 'मंजिल बदलें',

    // Roles & Dashboard
    'role.student': 'छात्र',
    'role.visitor': 'आगंतुक',
    'role.faculty': 'शिक्षक व कर्मचारी',
    'role.admin': 'प्रशासक',
    'dash.welcome': 'UNINAV परिसर में आपका स्वागत है',
    'dash.quickSearch': 'कमरे, प्रयोगशाला, शिक्षक या सुविधाएं खोजें...',
    'dash.totalTrips': 'कुल नेविगेशन यात्राएं',
    'dash.savedFavourites': 'सहेजे गए स्थान',
    'dash.availableRooms': 'उपलब्ध कमरे',
    'dash.recentScans': 'हालिया क्यूआर स्कैन',
    'dash.recentHistory': 'हालिया नेविगेशन इतिहास',
    'dash.campusStatus': 'परिसर की स्थिति',
    'dash.quickActions': 'त्वरित नेविगेशन',

    // Scanner
    'qr.startScanner': 'कैमरा स्कैनर शुरू करें',
    'qr.stopScanner': 'कैमरा बंद करें',
    'qr.switchCamera': 'कैमरा बदलें',
    'qr.manualSelect': 'या मैन्युअल रूप से प्रस्थान बिंदु चुनें',
    'qr.scanSuccess': 'क्यूआर कोड सत्यापित! स्थान प्राप्त हुआ:',
    'qr.instruction': 'परिसर के खंभों पर लगे UNINAV क्यूआर कोड को कैमरे के सामने रखें।',

    // Common
    'btn.save': 'सहेजें',
    'btn.cancel': 'रद्द करें',
    'btn.delete': 'हटाएं',
    'btn.edit': 'संपादित करें',
    'btn.add': 'नया जोड़ें',
    'btn.search': 'खोजें',
    'btn.filter': 'फ़िल्टर',
    'btn.clear': 'सभी साफ़ करें',
    'btn.navigate': 'स्थान देखें / नेविगेट करें',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('uninav_lang');
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [voiceGuidance, setVoiceGuidanceState] = useState<boolean>(() => {
    return localStorage.getItem('uninav_voice_guidance') !== 'false';
  });

  useEffect(() => {
    localStorage.setItem('uninav_lang', language);
  }, [language]);

  useEffect(() => {
    localStorage.setItem('uninav_voice_guidance', String(voiceGuidance));
  }, [voiceGuidance]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const setVoiceGuidance = (v: boolean) => {
    setVoiceGuidanceState(v);
  };

  const t = (key: string): string => {
    return translations[language]?.[key] || translations.en[key] || key;
  };

  const speakText = (text: string) => {
    if (!voiceGuidance || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.warn('Speech synthesis error:', e);
    }
  };

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, t, voiceGuidance, setVoiceGuidance, speakText }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
