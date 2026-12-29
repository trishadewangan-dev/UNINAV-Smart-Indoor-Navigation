import React, { useState, useRef, useEffect } from 'react';
import {
  Floor,
  Room,
  NavigationNode,
  NavigationEdge,
  RouteResult,
} from '../../types';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Navigation,
  MapPin,
  ArrowUpRight,
  Maximize2,
  Users,
  Compass,
} from 'lucide-react';

interface IndoorMapViewerProps {
  currentFloor: Floor;
  rooms: Room[];
  nodes: NavigationNode[];
  edges: NavigationEdge[];
  activeRoute: RouteResult | null;
  startNodeId: string | null;
  targetNodeId: string | null;
  onSelectRoom?: (room: Room) => void;
  onSelectNodeAsStart?: (node: NavigationNode) => void;
  onSelectNodeAsTarget?: (node: NavigationNode) => void;
  selectedRoomId?: string | null;
}

export const IndoorMapViewer: React.FC<IndoorMapViewerProps> = ({
  currentFloor,
  rooms,
  nodes,
  edges,
  activeRoute,
  startNodeId,
  targetNodeId,
  onSelectRoom,
  selectedRoomId,
}) => {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [hoveredRoom, setHoveredRoom] = useState<Room | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  // Filter entities belonging to this floor
  const floorRooms = rooms.filter((r) => r.floorId === currentFloor.id);
  const floorNodes = nodes.filter((n) => n.floorId === currentFloor.id);
  const floorEdges = edges.filter((e) => e.floorId === currentFloor.id);

  // Find start and target nodes on this floor (or elevator/stair transition if on another floor)
  const floorStartNode = floorNodes.find((n) => n.id === startNodeId);
  const floorTargetNode = floorNodes.find((n) => n.id === targetNodeId);

  // Extract path edges for current floor
  const routeNodesOnThisFloor: NavigationNode[] = [];
  if (activeRoute) {
    for (const n of activeRoute.pathNodes) {
      if (n.floorId === currentFloor.id) {
        routeNodesOnThisFloor.push(n);
      }
    }
  }

  // Generate SVG path for route line
  let routePathD = '';
  if (routeNodesOnThisFloor.length > 1) {
    routePathD = `M ${routeNodesOnThisFloor[0].x} ${routeNodesOnThisFloor[0].y}`;
    for (let i = 1; i < routeNodesOnThisFloor.length; i++) {
      routePathD += ` L ${routeNodesOnThisFloor[i].x} ${routeNodesOnThisFloor[i].y}`;
    }
  }

  const handleZoom = (delta: number) => {
    setScale((prev) => Math.min(2.5, Math.max(0.6, prev + delta)));
  };

  const handleReset = () => {
    setScale(1);
    setPan({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 0.1 : -0.1;
    handleZoom(zoomFactor);
  };

  // Color helper for room status
  const getRoomColor = (room: Room, isSelected: boolean) => {
    if (isSelected) return { fill: '#10B981', stroke: '#059669', text: '#FFFFFF' };
    switch (room.status) {
      case 'available':
        return { fill: '#DCEFE4', stroke: '#10B981', text: '#142D24' };
      case 'occupied':
        return { fill: '#FEE2E2', stroke: '#EF4444', text: '#991B1B' };
      case 'reserved':
        return { fill: '#FEF3C7', stroke: '#F59E0B', text: '#92400E' };
      case 'maintenance':
        return { fill: '#F3F4F6', stroke: '#9CA3AF', text: '#4B5563' };
    }
  };

  // Crowd edge color
  const getEdgeStroke = (edge: NavigationEdge) => {
    switch (edge.crowdLevel) {
      case 'high':
        return '#EF4444'; // Red
      case 'moderate':
        return '#F59E0B'; // Amber
      case 'blocked':
        return '#6B7280'; // Grey
      case 'low':
      default:
        return '#A7B5AC'; // Soft corridor line
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[520px] bg-[#142D24]/5 dark:bg-[#101A15]/60 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] overflow-hidden select-none cursor-grab active:cursor-grabbing shadow-inner"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onWheel={handleWheel}
    >
      {/* Top Map Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 bg-white/90 dark:bg-[#1C2B23]/90 backdrop-blur-md p-1.5 rounded-xl border border-[#E4EAE5] dark:border-[#304439] shadow-md">
        <button
          onClick={() => handleZoom(0.2)}
          title="Zoom In"
          className="p-2 hover:bg-[#DCEFE4] dark:hover:bg-[#142D24] rounded-lg text-[#17231D] dark:text-[#F3F7F4] transition"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => handleZoom(-0.2)}
          title="Zoom Out"
          className="p-2 hover:bg-[#DCEFE4] dark:hover:bg-[#142D24] rounded-lg text-[#17231D] dark:text-[#F3F7F4] transition"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={handleReset}
          title="Reset View"
          className="p-2 hover:bg-[#DCEFE4] dark:hover:bg-[#142D24] rounded-lg text-[#17231D] dark:text-[#F3F7F4] transition"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Top Left Compass & Floor Tag */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-white/90 dark:bg-[#1C2B23]/90 backdrop-blur-md px-3.5 py-2 rounded-xl border border-[#E4EAE5] dark:border-[#304439] shadow-md">
        <Compass className="w-5 h-5 text-[#10B981] animate-spin" style={{ animationDuration: '24s' }} />
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#718078] dark:text-[#A7B5AC]">
            Current Floor
          </span>
          <p className="text-sm font-bold text-[#142D24] dark:text-[#F3F7F4]">
            {currentFloor.name} ({currentFloor.levelCode})
          </p>
        </div>
      </div>

      {/* Bottom Map Legend */}
      <div className="absolute bottom-4 left-4 z-20 hidden md:flex items-center gap-3 bg-white/90 dark:bg-[#1C2B23]/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl border border-[#E4EAE5] dark:border-[#304439] text-xs font-medium text-[#718078] dark:text-[#A7B5AC] shadow-md">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#10B981]"></span> Available
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#EF4444]"></span> Occupied
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-sm bg-[#F59E0B]"></span> Reserved
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-0.5 bg-[#10B981]"></span> Active Path
        </div>
      </div>

      {/* Hovered Room Tooltip */}
      {hoveredRoom && (
        <div
          className="absolute z-30 pointer-events-none bg-white dark:bg-[#1C2B23] p-3 rounded-xl border border-[#10B981]/40 shadow-xl max-w-xs transition"
          style={{ top: 70, left: 20 }}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#10B981]/15 text-[#10B981]">
              {hoveredRoom.number}
            </span>
            <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded ${
              hoveredRoom.status === 'available' ? 'bg-[#DCEFE4] text-[#142D24]' : 'bg-red-100 text-red-800'
            }`}>
              {hoveredRoom.status}
            </span>
          </div>
          <h4 className="font-semibold text-sm text-[#142D24] dark:text-[#F3F7F4] leading-tight">
            {hoveredRoom.name}
          </h4>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            {hoveredRoom.department} • Capacity: {hoveredRoom.capacity}
          </p>
          {hoveredRoom.currentClassOrEvent && (
            <p className="text-[11px] text-[#10B981] font-medium mt-1">
              Event: {hoveredRoom.currentClassOrEvent}
            </p>
          )}
        </div>
      )}

      {/* SVG Canvas */}
      <svg
        viewBox={`0 0 ${currentFloor.svgMapWidth} ${currentFloor.svgMapHeight}`}
        className="w-full h-full transition-transform duration-75 ease-out"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <defs>
          {/* Subtle grid pattern */}
          <pattern id="floorGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity="0.04" strokeWidth="1" />
          </pattern>

          {/* Glowing animated line for active route */}
          <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Floor background rectangle */}
        <rect
          x="30"
          y="30"
          width={currentFloor.svgMapWidth - 60}
          height={currentFloor.svgMapHeight - 60}
          rx="18"
          fill="#FFFFFF"
          className="dark:fill-[#1C2B23]"
          stroke="#E4EAE5"
          className-stroke="dark:stroke-[#304439]"
          strokeWidth="3"
        />
        <rect
          x="30"
          y="30"
          width={currentFloor.svgMapWidth - 60}
          height={currentFloor.svgMapHeight - 60}
          rx="18"
          fill="url(#floorGrid)"
          className="text-[#142D24] dark:text-[#F3F7F4]"
        />

        {/* Corridor Network (Walkable edges) */}
        <g id="corridor-edges">
          {floorEdges.map((edge) => {
            const s = floorNodes.find((n) => n.id === edge.sourceNodeId);
            const t = floorNodes.find((n) => n.id === edge.targetNodeId);
            if (!s || !t) return null;
            return (
              <line
                key={edge.id}
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke={getEdgeStroke(edge)}
                strokeWidth={edge.crowdLevel === 'high' ? '4' : '3'}
                strokeDasharray={edge.isStairs ? '4 3' : 'none'}
                strokeLinecap="round"
                opacity="0.85"
              />
            );
          })}
        </g>

        {/* Rooms / Spaces */}
        <g id="rooms">
          {floorRooms.map((room) => {
            const isSelected = selectedRoomId === room.id;
            const style = getRoomColor(room, isSelected);
            return (
              <g
                key={room.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectRoom?.(room);
                }}
                onMouseEnter={() => setHoveredRoom(room)}
                onMouseLeave={() => setHoveredRoom(null)}
                className="cursor-pointer transition-all duration-150"
              >
                <rect
                  x={room.coordinates.x}
                  y={room.coordinates.y}
                  width={room.coordinates.width}
                  height={room.coordinates.height}
                  rx="10"
                  fill={style.fill}
                  stroke={style.stroke}
                  strokeWidth={isSelected ? '3' : '1.5'}
                  className="hover:opacity-90 shadow-sm"
                />
                {/* Room Number Badge */}
                <text
                  x={room.coordinates.x + 12}
                  y={room.coordinates.y + 24}
                  fill={style.text}
                  fontSize="12"
                  fontWeight="bold"
                >
                  {room.number}
                </text>
                {/* Room Label truncated */}
                <text
                  x={room.coordinates.x + 12}
                  y={room.coordinates.y + 42}
                  fill={style.text}
                  fontSize="10"
                  fontWeight="500"
                  opacity="0.85"
                >
                  {room.name.length > 20 ? room.name.slice(0, 18) + '...' : room.name}
                </text>
                {/* Capacity icon / text */}
                <text
                  x={room.coordinates.x + 12}
                  y={room.coordinates.y + room.coordinates.height - 12}
                  fill={style.text}
                  fontSize="9"
                  opacity="0.65"
                >
                  Cap: {room.capacity}
                </text>
              </g>
            );
          })}
        </g>

        {/* Navigation Nodes (Waypoints) */}
        <g id="navigation-nodes">
          {floorNodes.map((node) => {
            // Visual symbols for stairs and elevators
            if (node.type === 'elevator') {
              return (
                <g key={node.id} transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                  <rect width="24" height="24" rx="6" fill="#10B981" />
                  <text x="12" y="16" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">
                    LIFT
                  </text>
                </g>
              );
            }
            if (node.type === 'stairs') {
              return (
                <g key={node.id} transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                  <rect width="24" height="24" rx="6" fill="#F59E0B" />
                  <text x="12" y="16" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle">
                    STR
                  </text>
                </g>
              );
            }
            if (node.type === 'exit') {
              return (
                <g key={node.id} transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                  <rect width="24" height="24" rx="6" fill="#EF4444" />
                  <text x="12" y="16" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">
                    EXIT
                  </text>
                </g>
              );
            }
            if (node.type === 'entrance') {
              return (
                <g key={node.id} transform={`translate(${node.x - 12}, ${node.y - 12})`}>
                  <rect width="24" height="24" rx="6" fill="#142D24" />
                  <text x="12" y="16" fill="#FFFFFF" fontSize="8" fontWeight="bold" textAnchor="middle">
                    GATE
                  </text>
                </g>
              );
            }
            // Standard corridor node (subtle waypoint)
            return (
              <circle
                key={node.id}
                cx={node.x}
                cy={node.y}
                r="3"
                fill="#10B981"
                fillOpacity="0.4"
              />
            );
          })}
        </g>

        {/* ACTIVE CALCULATED ROUTE (Glowing animated trail) */}
        {routePathD && (
          <g id="active-route">
            {/* Soft background glow */}
            <path
              d={routePathD}
              fill="none"
              stroke="#10B981"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.3"
            />
            {/* Main high-contrast path */}
            <path
              d={routePathD}
              fill="none"
              stroke="#10B981"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-[dash_1s_linear_infinite]"
            />
          </g>
        )}

        {/* START BEACON PIN (If on this floor) */}
        {floorStartNode && (
          <g transform={`translate(${floorStartNode.x}, ${floorStartNode.y})`}>
            {/* Animated pulsing wave */}
            <circle r="18" fill="#10B981" fillOpacity="0.25" className="animate-ping" />
            <circle r="10" fill="#142D24" stroke="#FFFFFF" strokeWidth="2" />
            <circle r="4" fill="#34D399" />
            <text y="-16" textAnchor="middle" fill="#142D24" className="dark:fill-white font-bold text-[10px]">
              You are here
            </text>
          </g>
        )}

        {/* DESTINATION TARGET PIN (If on this floor) */}
        {floorTargetNode && (
          <g transform={`translate(${floorTargetNode.x}, ${floorTargetNode.y})`}>
            <circle r="14" fill="#EF4444" fillOpacity="0.3" className="animate-pulse" />
            <path
              d="M 0 0 C -6 -14, -8 -20, 0 -26 C 8 -20, 6 -14, 0 0 Z"
              fill="#EF4444"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <circle cx="0" cy="-18" r="3" fill="#FFFFFF" />
            <text y="-32" textAnchor="middle" fill="#EF4444" className="font-bold text-[11px]">
              Destination
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
