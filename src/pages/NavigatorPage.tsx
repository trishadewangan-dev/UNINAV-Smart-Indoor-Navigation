import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import {
  Compass,
  MapPin,
  Navigation,
  ArrowRight,
  Layers,
  Sparkles,
  QrCode,
  Volume2,
  VolumeX,
  Heart,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Zap,
  Users,
  Accessibility,
  Building as BuildingIcon,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCampusData } from '../context/CampusDataContext';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { IndoorMapViewer } from '../components/map/IndoorMapViewer';
import { findPath } from '../services/navigationAlgorithm';
import {
  Building,
  Floor,
  Room,
  NavigationNode,
  RoutePreference,
  RouteResult,
} from '../types';

export const NavigatorPage: React.FC = () => {
  const {
    buildings,
    floors,
    rooms,
    nodes,
    edges,
    qrLocations,
    recordNavigation,
    toggleFavourite,
    isFavourite,
  } = useCampusData();
  const { t, language, speakText, voiceGuidance } = useLanguage();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  // Selected Building & Floor
  const [selectedBuildingId, setSelectedBuildingId] = useState<string>(() => {
    return buildings[0]?.id || 'b-main';
  });

  const availableFloors = floors.filter((f) => f.buildingId === selectedBuildingId);
  const [selectedFloorId, setSelectedFloorId] = useState<string>(() => {
    return availableFloors[0]?.id || 'f-main-0';
  });

  // Navigation Points
  const [startNodeId, setStartNodeId] = useState<string>('node-m0-ent');
  const [targetNodeId, setTargetNodeId] = useState<string>('node-m1-door-101');
  const [routePreference, setRoutePreference] = useState<RoutePreference>('shortest');
  const [activeRoute, setActiveRoute] = useState<RouteResult | null>(null);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [navigationFinished, setNavigationFinished] = useState(false);

  // Sync if URL search params provide start or target
  useEffect(() => {
    const targetRoomId = searchParams.get('target');
    const startNodeParam = searchParams.get('start');
    const qrParam = searchParams.get('qr');
    const query = searchParams.get('search');

    if (targetRoomId) {
      const room = rooms.find((r) => r.id === targetRoomId);
      if (room) {
        setSelectedBuildingId(room.buildingId);
        setSelectedFloorId(room.floorId);
        setTargetNodeId(room.doorNodeId);
        setSelectedRoom(room);
      }
    }

    if (startNodeParam) {
      setStartNodeId(startNodeParam);
    }

    if (qrParam) {
      const qr = qrLocations.find((q) => q.code === qrParam || q.id === qrParam);
      if (qr) {
        setStartNodeId(qr.nodeId);
        setSelectedBuildingId(qr.buildingId);
        setSelectedFloorId(qr.floorId);
      }
    }

    if (query) {
      const q = query.toLowerCase();
      const matchedRoom = rooms.find(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.number.toLowerCase().includes(q) ||
          r.department.toLowerCase().includes(q)
      );
      if (matchedRoom) {
        setSelectedBuildingId(matchedRoom.buildingId);
        setSelectedFloorId(matchedRoom.floorId);
        setTargetNodeId(matchedRoom.doorNodeId);
        setSelectedRoom(matchedRoom);
      }
    }
  }, [searchParams, rooms, qrLocations]);

  // When building changes, ensure valid floor is selected
  const handleBuildingChange = (bId: string) => {
    setSelectedBuildingId(bId);
    const bFloors = floors.filter((f) => f.buildingId === bId);
    if (bFloors.length > 0) {
      setSelectedFloorId(bFloors[0].id);
    }
  };

  const currentFloor =
    floors.find((f) => f.id === selectedFloorId) || availableFloors[0] || floors[0];
  const currentBuilding =
    buildings.find((b) => b.id === selectedBuildingId) || buildings[0];

  // Calculate Route using Dijkstra/A*
  const handleCalculateRoute = () => {
    if (!startNodeId || !targetNodeId) return;

    const result = findPath(
      startNodeId,
      targetNodeId,
      nodes,
      edges,
      floors,
      routePreference
    );

    setActiveRoute(result);
    setNavigationFinished(false);

    if (result) {
      // Find start and target names
      const startNode = nodes.find((n) => n.id === startNodeId);
      const targetNode = nodes.find((n) => n.id === targetNodeId);

      // Record in navigation history
      recordNavigation({
        id: 'nav-' + Date.now(),
        userId: user?.id || 'guest',
        fromLocationId: startNodeId,
        fromLocationName: startNode?.label || 'Corridor Point',
        toLocationId: targetNodeId,
        toLocationName: selectedRoom ? `${selectedRoom.number} - ${selectedRoom.name}` : targetNode?.label || 'Target Room',
        date: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
        routeType: routePreference,
        distanceMeters: result.totalDistanceMeters,
        estimatedSeconds: Math.round(result.estimatedMinutes * 60),
        status: 'in_progress',
        timestamp: Date.now(),
      });

      // Voice prompt announcement
      if (voiceGuidance && result.instructions.length > 0) {
        const firstStep =
          language === 'hi' && result.instructions[0].textHi
            ? result.instructions[0].textHi
            : result.instructions[0].text;
        speakText(firstStep);
      }
    }
  };

  // Recalculate whenever preference or start/target changes if route is active
  useEffect(() => {
    if (activeRoute) {
      handleCalculateRoute();
    }
  }, [routePreference]);

  const handleRoomClick = (room: Room) => {
    setSelectedRoom(room);
    setTargetNodeId(room.doorNodeId);
  };

  const handleCompleteNavigation = () => {
    setNavigationFinished(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#10B981', '#34D399', '#142D24', '#F59E0B'],
    });
    speakText(
      language === 'hi'
        ? 'बधाई हो! आप अपने गंतव्य पर सुरक्षित पहुंच चुके हैं।'
        : 'Congratulations! You have successfully arrived at your destination.'
    );
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Deck */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-ping" />
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Compass className="w-6 h-6 text-[#10B981]" />
              {t('nav.navigator')}
            </h2>
          </div>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Real-time interactive multi-floor pathfinding with Dijkstra & A* algorithms, crowd awareness, and accessibility.
          </p>
        </div>

        {/* Building & Floor Selectors */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Building dropdown */}
          <div className="flex items-center gap-2 bg-[#F8F7F0] dark:bg-[#101A15] px-3 py-1.5 rounded-xl border border-[#E4EAE5] dark:border-[#304439]">
            <BuildingIcon className="w-4 h-4 text-[#10B981]" />
            <select
              value={selectedBuildingId}
              onChange={(e) => handleBuildingChange(e.target.value)}
              className="bg-transparent text-xs font-bold text-[#142D24] dark:text-[#F3F7F4] focus:outline-none cursor-pointer"
            >
              {buildings.map((b) => (
                <option key={b.id} value={b.id} className="dark:bg-[#1C2B23]">
                  {b.name} ({b.code})
                </option>
              ))}
            </select>
          </div>

          {/* Floor tabs */}
          <div className="flex items-center gap-1 bg-[#F8F7F0] dark:bg-[#101A15] p-1 rounded-xl border border-[#E4EAE5] dark:border-[#304439]">
            {availableFloors.map((fl) => (
              <button
                key={fl.id}
                onClick={() => setSelectedFloorId(fl.id)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                  selectedFloorId === fl.id
                    ? 'bg-[#10B981] text-white shadow-xs'
                    : 'text-[#718078] dark:text-[#A7B5AC] hover:text-[#17231D] dark:hover:text-white'
                }`}
              >
                {fl.levelCode}
              </button>
            ))}
          </div>

          {/* QR scanner quick trigger */}
          <button
            onClick={() => navigate('/scanner')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#142D24] dark:bg-[#304439] hover:bg-[#1F513B] text-white text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <QrCode className="w-3.5 h-3.5 text-[#34D399]" />
            <span>Scan QR</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Interactive Map + Routing Control Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Interactive Floor Map (8 Cols) */}
        <div className="lg:col-span-8 space-y-4">
          <IndoorMapViewer
            currentFloor={currentFloor}
            rooms={rooms}
            nodes={nodes}
            edges={edges}
            activeRoute={activeRoute}
            startNodeId={startNodeId}
            targetNodeId={targetNodeId}
            onSelectRoom={handleRoomClick}
            selectedRoomId={selectedRoom?.id}
          />

          {/* Selected Room Details Card */}
          {selectedRoom && (
            <div className="bg-white dark:bg-[#1C2B23] p-4 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981]">
                    {selectedRoom.number}
                  </span>
                  <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">
                    {selectedRoom.name}
                  </h4>
                  <span
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded ${
                      selectedRoom.status === 'available'
                        ? 'bg-[#DCEFE4] text-[#142D24]'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {selectedRoom.status}
                  </span>
                </div>
                <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
                  {selectedRoom.department} • Capacity: {selectedRoom.capacity} • Facilities:{' '}
                  {selectedRoom.facilities.join(', ')}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() =>
                    toggleFavourite(
                      selectedRoom.id,
                      selectedRoom.name,
                      selectedRoom.type,
                      currentBuilding.name,
                      currentFloor.name
                    )
                  }
                  title="Save to Favourites"
                  className={`p-2 rounded-xl border transition ${
                    isFavourite(selectedRoom.id)
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078] hover:text-[#17231D]'
                  }`}
                >
                  <Heart className="w-4 h-4 fill-current" />
                </button>
                <button
                  onClick={handleCalculateRoute}
                  className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold shadow-xs transition cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  Route to this Room
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Route Planner & Turn-by-Turn Panel (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Route Config Card */}
          <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center justify-between">
              <span>Route Configuration</span>
              <span className="text-[10px] font-semibold text-[#10B981]">Dijkstra / A* Graph</span>
            </h3>

            {/* Starting Point Selector */}
            <div>
              <label className="text-xs font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1.5">
                Starting Location (or QR Scan)
              </label>
              <select
                value={startNodeId}
                onChange={(e) => setStartNodeId(e.target.value)}
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-2 text-xs font-medium text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
              >
                {nodes.map((n) => (
                  <option key={n.id} value={n.id} className="dark:bg-[#1C2B23]">
                    {n.label} ({n.type})
                  </option>
                ))}
              </select>
            </div>

            {/* Destination Selector */}
            <div>
              <label className="text-xs font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1.5">
                Destination Room / Facility
              </label>
              <select
                value={targetNodeId}
                onChange={(e) => {
                  const targetId = e.target.value;
                  setTargetNodeId(targetId);
                  const foundRoom = rooms.find((r) => r.doorNodeId === targetId);
                  setSelectedRoom(foundRoom || null);
                }}
                className="w-full bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] rounded-xl px-3 py-2 text-xs font-medium text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
              >
                {rooms.map((r) => (
                  <option key={r.id} value={r.doorNodeId} className="dark:bg-[#1C2B23]">
                    {r.number} - {r.name} ({r.department})
                  </option>
                ))}
              </select>
            </div>

            {/* Route Preferences 4-Grid */}
            <div>
              <label className="text-xs font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1.5">
                Route Mode Preference
              </label>
              <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setRoutePreference('shortest')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    routePreference === 'shortest'
                      ? 'bg-[#DCEFE4] dark:bg-[#142D24] border-[#10B981] text-[#142D24] dark:text-[#34D399]'
                      : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078]'
                  }`}
                >
                  <Navigation className="w-3.5 h-3.5 text-[#10B981]" />
                  <span>Shortest</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoutePreference('fastest')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    routePreference === 'fastest'
                      ? 'bg-[#DCEFE4] dark:bg-[#142D24] border-[#10B981] text-[#142D24] dark:text-[#34D399]'
                      : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078]'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5 text-amber-500" />
                  <span>Fastest</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoutePreference('less_crowded')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    routePreference === 'less_crowded'
                      ? 'bg-[#DCEFE4] dark:bg-[#142D24] border-[#10B981] text-[#142D24] dark:text-[#34D399]'
                      : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078]'
                  }`}
                >
                  <Users className="w-3.5 h-3.5 text-blue-500" />
                  <span>Less Crowded</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRoutePreference('wheelchair')}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 transition cursor-pointer ${
                    routePreference === 'wheelchair'
                      ? 'bg-[#DCEFE4] dark:bg-[#142D24] border-[#10B981] text-[#142D24] dark:text-[#34D399]'
                      : 'border-[#E4EAE5] dark:border-[#304439] text-[#718078]'
                  }`}
                >
                  <Accessibility className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Accessible</span>
                </button>
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={handleCalculateRoute}
              className="w-full py-2.5 rounded-xl bg-[#142D24] dark:bg-[#10B981] hover:bg-[#1F513B] text-white text-xs font-bold shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Navigation className="w-4 h-4 text-[#34D399] dark:text-[#142D24]" />
              <span>{t('map.findRoute')}</span>
            </button>
          </div>

          {/* Route Summary & Turn-by-Turn Card */}
          {activeRoute && (
            <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4 animate-in fade-in">
              {/* Metric Badges */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
                  <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC] block">Distance</span>
                  <span className="text-sm font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
                    {activeRoute.totalDistanceMeters}m
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
                  <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC] block">Est. Time</span>
                  <span className="text-sm font-extrabold text-[#142D24] dark:text-[#F3F7F4]">
                    {activeRoute.estimatedMinutes} min
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
                  <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC] block">Congestion</span>
                  <span className="text-sm font-extrabold text-[#10B981]">
                    {activeRoute.crowdScoreAverage}/10
                  </span>
                </div>
              </div>

              {/* Rationale Explanation */}
              <div className="p-3 rounded-xl bg-[#DCEFE4]/40 dark:bg-[#142D24]/60 border border-[#10B981]/25 text-xs text-[#142D24] dark:text-[#F3F7F4] flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <p className="text-[11px] leading-relaxed">{activeRoute.routeExplanation}</p>
              </div>

              {/* Multi-floor transitions badge */}
              {activeRoute.floorTransitions.length > 0 && (
                <div className="space-y-1">
                  {activeRoute.floorTransitions.map((tr, idx) => (
                    <div
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-[#F59E0B]/10 border border-[#F59E0B]/30 text-[11px] font-semibold text-[#B45309] dark:text-[#FBBF24] flex items-center justify-between"
                    >
                      <span>
                        Floor Change: {tr.fromFloorName} → {tr.toFloorName}
                      </span>
                      <span className="uppercase text-[9px] px-1.5 py-0.5 rounded bg-[#F59E0B] text-white">
                        via {tr.via}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Turn-by-Turn list */}
              <div>
                <h4 className="font-bold text-xs text-[#142D24] dark:text-[#F3F7F4] mb-2 flex items-center justify-between">
                  <span>{t('map.turnByTurn')}</span>
                  <button
                    onClick={() => {
                      const allText = activeRoute.instructions
                        .map((step) =>
                          language === 'hi' && step.textHi ? step.textHi : step.text
                        )
                        .join('. ');
                      speakText(allText);
                    }}
                    title="Read all directions aloud"
                    className="text-[#10B981] hover:underline text-[11px] font-medium flex items-center gap-1 cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Listen All</span>
                  </button>
                </h4>

                <div className="max-h-56 overflow-y-auto space-y-2 pr-1">
                  {activeRoute.instructions.map((step) => (
                    <div
                      key={step.stepIndex}
                      className="p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] flex items-start gap-2.5 text-xs text-[#17231D] dark:text-[#F3F7F4]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#10B981] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                        {step.stepIndex}
                      </span>
                      <div className="flex-1">
                        <p className="font-medium leading-snug">
                          {language === 'hi' && step.textHi ? step.textHi : step.text}
                        </p>
                        <span className="text-[10px] text-[#718078] dark:text-[#A7B5AC]">
                          {step.floorName} {step.distanceMeters > 0 ? `• ${step.distanceMeters}m` : ''}
                        </span>
                      </div>
                      <button
                        onClick={() =>
                          speakText(language === 'hi' && step.textHi ? step.textHi : step.text)
                        }
                        title="Read step"
                        className="p-1 rounded text-[#718078] hover:text-[#10B981]"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Complete Navigation Button */}
              {!navigationFinished ? (
                <button
                  onClick={handleCompleteNavigation}
                  className="w-full py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark as Arrived / Finish</span>
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-center text-xs font-bold text-emerald-800 dark:text-emerald-300">
                  🎉 Navigation Completed! Route saved in history.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
