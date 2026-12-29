# UNINAV – Smart Indoor Navigation System & Campus Intelligence Platform

> **Brand Tagline**: Navigate Smarter. Explore Better.

UNINAV is an enterprise-grade, responsive, full-stack indoor navigation and campus intelligence web application built for universities, colleges, hospitals, research institutions, airports, and corporate office parks.

---

## 1. Core Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons, React Router v7.
- **Backend**: Node.js & Express server-side routing on port 3000 (`server.ts`).
- **Pathfinding Algorithms**: Dijkstra & A* graph-based routing engine with multi-floor transitions (stairs & elevators) and 4 route preferences:
  1. *Shortest Route* (Minimizes physical travel distance)
  2. *Fastest Route* (Minimizes transit latency & vertical delay)
  3. *Less Crowded Route* (Penalizes congestion spikes & crowded corridors)
  4. *Wheelchair Accessible Route* (Strictly step-free, wide pathways & elevator mandatory)
- **AI Engine**: Gemini 3.8 Flash (`gemini-3.8-flash`) via server-side `@google/genai` integration with zero browser API key exposure.
- **QR Positioning**: Real browser-based camera QR code scanning powered by `html5-qrcode`, with camera flipping and fallback manual marker selection.
- **PWA & Offline**: Web App Manifest (`manifest.json`), Service Worker (`sw.js`), and LocalStorage/IndexedDB persistent state.
- **Multilingual**: Native bilingual support in **English** and **हिंदी (Hindi)** including turn-by-turn text-to-speech directions.

---

## 2. Branding & Design System

- **Forest Green**: `#142D24`
- **Deep Green**: `#1F513B`
- **Emerald**: `#10B981`
- **Soft Sage**: `#DCEFE4`
- **Ivory Background**: `#F8F7F0`
- **White Cards**: `#FFFFFF`
- **Main Text**: `#17231D`
- **Secondary Text**: `#718078`
- **Borders**: `#E4EAE5`
- **Warning Amber**: `#F59E0B`
- **Error Red**: `#EF4444`

Dark mode is fully supported with persistent theme selection.

---

## 3. Implemented Modules & Pages

1. **Landing Page** (`/`): Features showcase, telemetry ticker, and direct role launches.
2. **Login** (`/login`): 1-click role demo logins for Student, Visitor, Faculty, Admin, plus credentials.
3. **Registration** (`/register`): Role-based profile registration.
4. **Forgot Password** (`/forgot-password`): Password reset link dispatch simulation.
5. **Student Dashboard** (`/dashboard/student`): Personal trips, saved favourites, free rooms, recent history.
6. **Visitor Dashboard** (`/dashboard/visitor`): Key attractions, facility guides, and emergency hotlines.
7. **Faculty/Staff Dashboard** (`/dashboard/faculty`): Office presence status toggle, consultation hours, lab allocations.
8. **Admin Dashboard** (`/dashboard/admin`): Real campus spatial inventory, occupancy rates, and navigation metrics.
9. **Indoor Live Navigator** (`/navigator`): Interactive SVG floor plans, pan/zoom, room highlighting, animated path, turn-by-turn directions, audio voice guidance, and confetti arrival celebration.
10. **Campus Directory** (`/directory`): Searchable building and room index with department filters.
11. **Faculty Finder** (`/faculty`): Directory with designation, subjects, office hours, and "Find Location" direct routing.
12. **Room Availability** (`/rooms`): Live statuses (*Available*, *Occupied*, *Reserved*, *Maintenance*) and admin overrides.
13. **Real QR Scanner** (`/scanner`): Real camera scanning, camera toggle, and indoor calibration.
14. **Navigation History** (`/history`): Filterable trip log with revisit and deletion capabilities.
15. **Favourite Locations** (`/favourites`): Quick-jump saved rooms and labs.
16. **Campus Facility Finder** (`/facilities`): Restrooms, cafeterias, medical rooms, elevators, and exits.
17. **AI BLASTER Assistant**: Floating Gemini assistant grounded in real campus records with voice recognition & synthesis.
18. **Admin AI BLASTER** (`/admin/ai-blaster`): Audit intelligence for occupancy, data quality, and traffic reports.
19. **Announcements** (`/announcements`): Campus maintenance, emergency alerts, and admin publishing.
20. **Reports & Analytics** (`/analytics`): Computed from real stored records.
21. **Settings & Profile** (`/settings`): Profile editing, theme toggle, language selection, and voice settings.
22. **Emergency Assistance** (`/emergency`): Rapid exits, medical trauma posts, and approved evacuation protocols.
23. **Admin Control Center** (`/admin/manage`): Room CRUD, building management, corridor congestion weights, QR code generation/download, and JSON import/export.

---

## 4. Setup & Running Locally

### Installation
```bash
npm install
```

### Development Mode
```bash
npm run dev
```
Starts Express on port 3000 with Vite middleware.

### Production Build
```bash
npm run build
npm start
```

---

## 5. Firebase & Gemini API Configuration

### Gemini API
1. Set `GEMINI_API_KEY` in the Secrets panel in AI Studio or in your `.env` file.
2. The server-side route `/api/gemini/blaster` automatically uses model `'gemini-3.8-flash'`.
3. If no key is present, the app automatically transitions to the **Local Intelligence Engine**, providing accurate answers from verified campus records without crashing.

### Firebase Integration
UNINAV includes an offline-first storage engine that works immediately in local demonstration mode. To connect Google Cloud Firestore:
1. Enable Firestore and Firebase Authentication in the Firebase Console.
2. Deploy the recommended Firestore security rules documented in the in-app Database Status guide.

---

## 6. How to Download as ZIP
In Google AI Studio Build, click the **Export / Download** button in the top menu to download the complete codebase as a ZIP archive.
