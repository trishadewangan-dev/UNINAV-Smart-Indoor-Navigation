export type UserRole = 'student' | 'visitor' | 'faculty' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  studentId?: string;
  employeeId?: string;
  officeRoomId?: string;
  createdAt: string;
  passwordHash?: string;
  rememberMe?: boolean;
}

export interface Building {
  id: string;
  name: string;
  code: string;
  description: string;
  floorsCount: number;
  latitude: number;
  longitude: number;
  totalRooms: number;
  address: string;
  imageUrl?: string;
}

export interface Floor {
  id: string;
  buildingId: string;
  floorNumber: number; // 0 = Ground, 1 = 1st, 2 = 2nd
  name: string; // e.g. "Ground Floor", "1st Floor"
  levelCode: string; // e.g. "GF", "L1", "L2"
  svgMapWidth: number;
  svgMapHeight: number;
  roomsCount: number;
}

export type RoomStatus = 'available' | 'occupied' | 'reserved' | 'maintenance';
export type RoomType = 'lecture' | 'lab' | 'office' | 'library' | 'facility' | 'restroom' | 'auditorium' | 'medical';

export interface Room {
  id: string;
  buildingId: string;
  floorId: string;
  number: string;
  name: string;
  department: string;
  capacity: number;
  type: RoomType;
  status: RoomStatus;
  facilities: string[];
  currentClassOrEvent?: string;
  timetable?: {
    time: string;
    course: string;
    instructor: string;
  }[];
  // SVG bounding coordinates on the floor plan
  coordinates: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  doorNodeId: string; // Navigation node connected to this room
}

export type NodeType = 'corridor' | 'door' | 'stairs' | 'elevator' | 'entrance' | 'exit' | 'ramp';

export interface NavigationNode {
  id: string;
  buildingId: string;
  floorId: string;
  label: string;
  x: number;
  y: number;
  type: NodeType;
  isAccessible: boolean;
  floorTransitionTarget?: {
    buildingId: string;
    floorId: string;
    targetNodeId: string;
    type: 'stairs' | 'elevator';
  };
}

export type CrowdLevel = 'low' | 'moderate' | 'high' | 'blocked';

export interface NavigationEdge {
  id: string;
  sourceNodeId: string;
  targetNodeId: string;
  distance: number; // in meters
  isAccessible: boolean; // wheelchair accessible
  crowdLevel: CrowdLevel;
  crowdScore: number; // 1 (low) to 10 (blocked)
  isStairs: boolean;
  isElevator: boolean;
  buildingId: string;
  floorId: string;
}

export interface QRLocation {
  id: string;
  code: string; // e.g., "UNINAV-M-GF-ENT"
  label: string;
  buildingId: string;
  floorId: string;
  nodeId: string;
  description: string;
  createdAt: string;
  isActive: boolean;
}

export interface Faculty {
  id: string;
  name: string;
  facultyId: string;
  department: string;
  designation: string;
  email: string;
  phone: string;
  officeRoomId: string;
  buildingId: string;
  floorId: string;
  officeHours: string;
  status: 'available' | 'in_meeting' | 'away' | 'on_leave';
  subjects: string[];
}

export type FacilityCategory =
  | 'library'
  | 'canteen'
  | 'washroom'
  | 'water'
  | 'parking'
  | 'reception'
  | 'security'
  | 'medical'
  | 'first_aid'
  | 'elevator'
  | 'stairs'
  | 'emergency_exit'
  | 'ramp';

export interface Facility {
  id: string;
  name: string;
  category: FacilityCategory;
  buildingId: string;
  floorId: string;
  roomId?: string;
  nodeId: string;
  description: string;
  isAccessible: boolean;
}

export interface CrowdReport {
  id: string;
  buildingId: string;
  floorId: string;
  edgeOrAreaId: string;
  crowdLevel: CrowdLevel;
  reportedAt: string;
  source: 'LIVE DATA' | 'MANUALLY UPDATED DATA' | 'DEMO DATA';
}

export type RoutePreference = 'shortest' | 'fastest' | 'less_crowded' | 'wheelchair';

export interface TurnInstruction {
  stepIndex: number;
  text: string;
  textHi?: string;
  distanceMeters: number;
  icon: 'straight' | 'turn-left' | 'turn-right' | 'stairs' | 'elevator' | 'arrival' | 'start';
  floorId: string;
  floorName: string;
  nodeId: string;
}

export interface RouteResult {
  pathNodeIds: string[];
  pathNodes: NavigationNode[];
  totalDistanceMeters: number;
  estimatedMinutes: number;
  instructions: TurnInstruction[];
  floorTransitions: {
    fromFloorId: string;
    toFloorId: string;
    fromFloorName: string;
    toFloorName: string;
    via: 'stairs' | 'elevator';
  }[];
  routeExplanation: string;
  crowdScoreAverage: number;
  preferenceUsed: RoutePreference;
}

export interface NavigationHistoryItem {
  id: string;
  userId: string;
  fromLocationId: string;
  fromLocationName: string;
  toLocationId: string;
  toLocationName: string;
  date: string;
  routeType: RoutePreference;
  distanceMeters: number;
  estimatedSeconds: number;
  status: 'completed' | 'cancelled' | 'in_progress';
  timestamp: number;
}

export interface FavouriteLocation {
  id: string;
  userId: string;
  locationId: string;
  name: string;
  category: string;
  buildingName: string;
  floorName: string;
  addedAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'info' | 'warning' | 'emergency' | 'maintenance';
  targetRoles: UserRole[];
  date: string;
  author: string;
  active: boolean;
  buildingId?: string;
}

export interface DataSourceMetadata {
  id: string;
  datasetName: string;
  originalSource: string;
  sourceUrl: string;
  importDate: string;
  verificationStatus: 'VERIFIED REAL DATA' | 'IMPORTED RESEARCH DATA' | 'DEMONSTRATION DATA';
  dataLicence: string;
  recordsCount: number;
}
