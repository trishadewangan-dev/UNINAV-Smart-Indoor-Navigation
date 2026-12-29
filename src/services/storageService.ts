import {
  Building,
  Floor,
  Room,
  NavigationNode,
  NavigationEdge,
  QRLocation,
  Faculty,
  Facility,
  Announcement,
  NavigationHistoryItem,
  FavouriteLocation,
  DataSourceMetadata,
  CrowdReport,
  UserProfile,
} from '../types';
import {
  INITIAL_BUILDINGS,
  INITIAL_FLOORS,
  INITIAL_ROOMS,
  INITIAL_NODES,
  INITIAL_EDGES,
  INITIAL_QR_LOCATIONS,
  INITIAL_FACULTY,
  INITIAL_FACILITIES,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_DATA_SOURCE,
} from '../data/mockCampusData';

const STORAGE_KEYS = {
  BUILDINGS: 'uninav_buildings_v1',
  FLOORS: 'uninav_floors_v1',
  ROOMS: 'uninav_rooms_v1',
  NODES: 'uninav_nodes_v1',
  EDGES: 'uninav_edges_v1',
  QR_LOCATIONS: 'uninav_qr_locations_v1',
  FACULTY: 'uninav_faculty_v1',
  FACILITIES: 'uninav_facilities_v1',
  ANNOUNCEMENTS: 'uninav_announcements_v1',
  HISTORY: 'uninav_history_v1',
  FAVOURITES: 'uninav_favourites_v1',
  USERS: 'uninav_users_v1',
  DATA_SOURCES: 'uninav_data_sources_v1',
  CROWD_REPORTS: 'uninav_crowd_reports_v1',
};

class StorageService {
  // Generic safe get
  private get<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      if (!item) return defaultValue;
      return JSON.parse(item) as T;
    } catch (e) {
      console.warn(`Failed reading ${key} from storage:`, e);
      return defaultValue;
    }
  }

  // Generic safe set
  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Failed writing ${key} to storage:`, e);
    }
  }

  // Initialize defaults if empty
  public initialize(): void {
    if (!localStorage.getItem(STORAGE_KEYS.BUILDINGS)) {
      this.set(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FLOORS)) {
      this.set(STORAGE_KEYS.FLOORS, INITIAL_FLOORS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ROOMS)) {
      this.set(STORAGE_KEYS.ROOMS, INITIAL_ROOMS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.NODES)) {
      this.set(STORAGE_KEYS.NODES, INITIAL_NODES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.EDGES)) {
      this.set(STORAGE_KEYS.EDGES, INITIAL_EDGES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.QR_LOCATIONS)) {
      this.set(STORAGE_KEYS.QR_LOCATIONS, INITIAL_QR_LOCATIONS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FACULTY)) {
      this.set(STORAGE_KEYS.FACULTY, INITIAL_FACULTY);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FACILITIES)) {
      this.set(STORAGE_KEYS.FACILITIES, INITIAL_FACILITIES);
    }
    if (!localStorage.getItem(STORAGE_KEYS.ANNOUNCEMENTS)) {
      this.set(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.DATA_SOURCES)) {
      this.set(STORAGE_KEYS.DATA_SOURCES, [INITIAL_DATA_SOURCE]);
    }
    if (!localStorage.getItem(STORAGE_KEYS.HISTORY)) {
      // Seed a few initial realistic history entries
      const sampleHistory: NavigationHistoryItem[] = [
        {
          id: 'hist-001',
          userId: 'user-student-demo',
          fromLocationId: 'node-m0-ent',
          fromLocationName: 'Main South Entrance',
          toLocationId: 'node-m1-door-101',
          toLocationName: 'Central University Library (M-101)',
          date: '2026-10-31 10:15',
          routeType: 'shortest',
          distanceMeters: 46,
          estimatedSeconds: 42,
          status: 'completed',
          timestamp: Date.now() - 3600000 * 4,
        },
        {
          id: 'hist-002',
          userId: 'user-student-demo',
          fromLocationId: 'node-t0-ent',
          fromLocationName: 'Tech Wing Main Entrance',
          toLocationId: 'node-t0-door-002',
          toLocationName: 'AI & High-Perf Lab (T-002)',
          date: '2026-10-30 14:20',
          routeType: 'less_crowded',
          distanceMeters: 20,
          estimatedSeconds: 22,
          status: 'completed',
          timestamp: Date.now() - 3600000 * 28,
        },
      ];
      this.set(STORAGE_KEYS.HISTORY, sampleHistory);
    }
    if (!localStorage.getItem(STORAGE_KEYS.FAVOURITES)) {
      const sampleFavourites: FavouriteLocation[] = [
        {
          id: 'fav-1',
          userId: 'user-student-demo',
          locationId: 'rm-m-101',
          name: 'Central University Library',
          category: 'Library',
          buildingName: 'Main Academic Block',
          floorName: 'First Floor',
          addedAt: '2026-10-25',
        },
        {
          id: 'fav-2',
          userId: 'user-student-demo',
          locationId: 'rm-t-002',
          name: 'AI & Machine Learning High-Perf Lab',
          category: 'Lab',
          buildingName: 'Tech & Innovation Wing',
          floorName: 'Ground Floor',
          addedAt: '2026-10-26',
        },
      ];
      this.set(STORAGE_KEYS.FAVOURITES, sampleFavourites);
    }
  }

  // Buildings
  public getBuildings(): Building[] {
    return this.get<Building[]>(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS);
  }
  public saveBuilding(building: Building): void {
    const list = this.getBuildings();
    const idx = list.findIndex((b) => b.id === building.id);
    if (idx >= 0) list[idx] = building;
    else list.push(building);
    this.set(STORAGE_KEYS.BUILDINGS, list);
  }
  public deleteBuilding(id: string): void {
    const list = this.getBuildings().filter((b) => b.id !== id);
    this.set(STORAGE_KEYS.BUILDINGS, list);
  }

  // Floors
  public getFloors(): Floor[] {
    return this.get<Floor[]>(STORAGE_KEYS.FLOORS, INITIAL_FLOORS);
  }
  public saveFloor(floor: Floor): void {
    const list = this.getFloors();
    const idx = list.findIndex((f) => f.id === floor.id);
    if (idx >= 0) list[idx] = floor;
    else list.push(floor);
    this.set(STORAGE_KEYS.FLOORS, list);
  }

  // Rooms
  public getRooms(): Room[] {
    return this.get<Room[]>(STORAGE_KEYS.ROOMS, INITIAL_ROOMS);
  }
  public saveRoom(room: Room): void {
    const list = this.getRooms();
    const idx = list.findIndex((r) => r.id === room.id);
    if (idx >= 0) list[idx] = room;
    else list.push(room);
    this.set(STORAGE_KEYS.ROOMS, list);
  }
  public deleteRoom(id: string): void {
    const list = this.getRooms().filter((r) => r.id !== id);
    this.set(STORAGE_KEYS.ROOMS, list);
  }

  // Nodes & Edges
  public getNodes(): NavigationNode[] {
    return this.get<NavigationNode[]>(STORAGE_KEYS.NODES, INITIAL_NODES);
  }
  public saveNode(node: NavigationNode): void {
    const list = this.getNodes();
    const idx = list.findIndex((n) => n.id === node.id);
    if (idx >= 0) list[idx] = node;
    else list.push(node);
    this.set(STORAGE_KEYS.NODES, list);
  }
  public deleteNode(id: string): void {
    const list = this.getNodes().filter((n) => n.id !== id);
    this.set(STORAGE_KEYS.NODES, list);
  }

  public getEdges(): NavigationEdge[] {
    return this.get<NavigationEdge[]>(STORAGE_KEYS.EDGES, INITIAL_EDGES);
  }
  public saveEdge(edge: NavigationEdge): void {
    const list = this.getEdges();
    const idx = list.findIndex((e) => e.id === edge.id);
    if (idx >= 0) list[idx] = edge;
    else list.push(edge);
    this.set(STORAGE_KEYS.EDGES, list);
  }
  public deleteEdge(id: string): void {
    const list = this.getEdges().filter((e) => e.id !== id);
    this.set(STORAGE_KEYS.EDGES, list);
  }

  // QR Locations
  public getQRLocations(): QRLocation[] {
    return this.get<QRLocation[]>(STORAGE_KEYS.QR_LOCATIONS, INITIAL_QR_LOCATIONS);
  }
  public saveQRLocation(qr: QRLocation): void {
    const list = this.getQRLocations();
    const idx = list.findIndex((q) => q.id === qr.id);
    if (idx >= 0) list[idx] = qr;
    else list.push(qr);
    this.set(STORAGE_KEYS.QR_LOCATIONS, list);
  }
  public deleteQRLocation(id: string): void {
    const list = this.getQRLocations().filter((q) => q.id !== id);
    this.set(STORAGE_KEYS.QR_LOCATIONS, list);
  }

  // Faculty
  public getFaculty(): Faculty[] {
    return this.get<Faculty[]>(STORAGE_KEYS.FACULTY, INITIAL_FACULTY);
  }
  public saveFaculty(fac: Faculty): void {
    const list = this.getFaculty();
    const idx = list.findIndex((f) => f.id === fac.id);
    if (idx >= 0) list[idx] = fac;
    else list.push(fac);
    this.set(STORAGE_KEYS.FACULTY, list);
  }
  public deleteFaculty(id: string): void {
    const list = this.getFaculty().filter((f) => f.id !== id);
    this.set(STORAGE_KEYS.FACULTY, list);
  }

  // Facilities
  public getFacilities(): Facility[] {
    return this.get<Facility[]>(STORAGE_KEYS.FACILITIES, INITIAL_FACILITIES);
  }
  public saveFacility(fac: Facility): void {
    const list = this.getFacilities();
    const idx = list.findIndex((f) => f.id === fac.id);
    if (idx >= 0) list[idx] = fac;
    else list.push(fac);
    this.set(STORAGE_KEYS.FACILITIES, list);
  }

  // Announcements
  public getAnnouncements(): Announcement[] {
    return this.get<Announcement[]>(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
  }
  public saveAnnouncement(ann: Announcement): void {
    const list = this.getAnnouncements();
    const idx = list.findIndex((a) => a.id === ann.id);
    if (idx >= 0) list[idx] = ann;
    else list.unshift(ann);
    this.set(STORAGE_KEYS.ANNOUNCEMENTS, list);
  }
  public deleteAnnouncement(id: string): void {
    const list = this.getAnnouncements().filter((a) => a.id !== id);
    this.set(STORAGE_KEYS.ANNOUNCEMENTS, list);
  }

  // Navigation History
  public getHistory(userId?: string): NavigationHistoryItem[] {
    const list = this.get<NavigationHistoryItem[]>(STORAGE_KEYS.HISTORY, []);
    return userId ? list.filter((h) => h.userId === userId) : list;
  }
  public addHistoryItem(item: NavigationHistoryItem): void {
    const list = this.getHistory();
    list.unshift(item);
    this.set(STORAGE_KEYS.HISTORY, list.slice(0, 150)); // keep last 150
  }
  public deleteHistoryItem(id: string): void {
    const list = this.getHistory().filter((h) => h.id !== id);
    this.set(STORAGE_KEYS.HISTORY, list);
  }
  public clearHistory(userId?: string): void {
    if (userId) {
      const remaining = this.getHistory().filter((h) => h.userId !== userId);
      this.set(STORAGE_KEYS.HISTORY, remaining);
    } else {
      this.set(STORAGE_KEYS.HISTORY, []);
    }
  }

  // Favourites
  public getFavourites(userId?: string): FavouriteLocation[] {
    const list = this.get<FavouriteLocation[]>(STORAGE_KEYS.FAVOURITES, []);
    return userId ? list.filter((f) => f.userId === userId) : list;
  }
  public addFavourite(fav: FavouriteLocation): void {
    const list = this.getFavourites();
    if (!list.some((f) => f.locationId === fav.locationId && f.userId === fav.userId)) {
      list.unshift(fav);
      this.set(STORAGE_KEYS.FAVOURITES, list);
    }
  }
  public removeFavourite(locationId: string, userId: string): void {
    const list = this.getFavourites().filter(
      (f) => !(f.locationId === locationId && f.userId === userId)
    );
    this.set(STORAGE_KEYS.FAVOURITES, list);
  }

  // Crowd Reports
  public getCrowdReports(): CrowdReport[] {
    return this.get<CrowdReport[]>(STORAGE_KEYS.CROWD_REPORTS, []);
  }
  public addCrowdReport(report: CrowdReport): void {
    const list = this.getCrowdReports();
    list.unshift(report);
    this.set(STORAGE_KEYS.CROWD_REPORTS, list.slice(0, 50));

    // Also update edge crowd level if edgeOrAreaId matches edge
    const edges = this.getEdges();
    const targetEdge = edges.find((e) => e.id === report.edgeOrAreaId);
    if (targetEdge) {
      targetEdge.crowdLevel = report.crowdLevel;
      targetEdge.crowdScore =
        report.crowdLevel === 'high' ? 8 : report.crowdLevel === 'moderate' ? 5 : 2;
      this.saveEdge(targetEdge);
    }
  }

  // Data Sources & Import/Export
  public getDataSources(): DataSourceMetadata[] {
    return this.get<DataSourceMetadata[]>(STORAGE_KEYS.DATA_SOURCES, [INITIAL_DATA_SOURCE]);
  }
  public addDataSource(source: DataSourceMetadata): void {
    const list = this.getDataSources();
    list.unshift(source);
    this.set(STORAGE_KEYS.DATA_SOURCES, list);
  }

  // Reset to Factory Demonstration Campus
  public resetToFactory(): void {
    this.set(STORAGE_KEYS.BUILDINGS, INITIAL_BUILDINGS);
    this.set(STORAGE_KEYS.FLOORS, INITIAL_FLOORS);
    this.set(STORAGE_KEYS.ROOMS, INITIAL_ROOMS);
    this.set(STORAGE_KEYS.NODES, INITIAL_NODES);
    this.set(STORAGE_KEYS.EDGES, INITIAL_EDGES);
    this.set(STORAGE_KEYS.QR_LOCATIONS, INITIAL_QR_LOCATIONS);
    this.set(STORAGE_KEYS.FACULTY, INITIAL_FACULTY);
    this.set(STORAGE_KEYS.FACILITIES, INITIAL_FACILITIES);
    this.set(STORAGE_KEYS.ANNOUNCEMENTS, INITIAL_ANNOUNCEMENTS);
    this.set(STORAGE_KEYS.DATA_SOURCES, [INITIAL_DATA_SOURCE]);
  }

  // Export all campus records as JSON
  public exportCampusJSON(): string {
    return JSON.stringify(
      {
        uninav_export_version: '1.0',
        exportedAt: new Date().toISOString(),
        buildings: this.getBuildings(),
        floors: this.getFloors(),
        rooms: this.getRooms(),
        nodes: this.getNodes(),
        edges: this.getEdges(),
        faculty: this.getFaculty(),
        facilities: this.getFacilities(),
        qrLocations: this.getQRLocations(),
      },
      null,
      2
    );
  }

  // Import JSON with duplicate detection & validation
  public importCampusJSON(jsonString: string, sourceLabel: string): { success: boolean; message: string; count: number } {
    try {
      const data = JSON.parse(jsonString);
      let count = 0;

      if (Array.isArray(data.rooms)) {
        const currentRooms = this.getRooms();
        for (const room of data.rooms) {
          if (room.id && room.name && room.number) {
            const existingIdx = currentRooms.findIndex((r) => r.id === room.id || (r.buildingId === room.buildingId && r.number === room.number));
            if (existingIdx >= 0) {
              currentRooms[existingIdx] = room;
            } else {
              currentRooms.push(room);
            }
            count++;
          }
        }
        this.set(STORAGE_KEYS.ROOMS, currentRooms);
      }

      if (Array.isArray(data.faculty)) {
        const currentFac = this.getFaculty();
        for (const f of data.faculty) {
          if (f.id && f.name) {
            const idx = currentFac.findIndex((cf) => cf.id === f.id);
            if (idx >= 0) currentFac[idx] = f;
            else currentFac.push(f);
            count++;
          }
        }
        this.set(STORAGE_KEYS.FACULTY, currentFac);
      }

      this.addDataSource({
        id: 'ds-' + Date.now(),
        datasetName: sourceLabel || 'User Imported Campus Dataset',
        originalSource: 'Admin File Upload',
        sourceUrl: 'local://import',
        importDate: new Date().toISOString(),
        verificationStatus: 'IMPORTED RESEARCH DATA',
        dataLicence: 'Custom Import',
        recordsCount: count,
      });

      return { success: true, message: `Successfully imported ${count} campus records!`, count };
    } catch (err: any) {
      return { success: false, message: `JSON parse error: ${err.message}`, count: 0 };
    }
  }

  // Real Stored Analytics Calculation
  public getAnalytics() {
    const history = this.getHistory();
    const rooms = this.getRooms();
    const buildings = this.getBuildings();
    const qrLocations = this.getQRLocations();

    const totalTrips = history.length;
    let totalMetersWalked = 0;
    const destCountMap: Record<string, number> = {};
    const routeTypeMap: Record<string, number> = {
      shortest: 0,
      fastest: 0,
      less_crowded: 0,
      wheelchair: 0,
    };

    for (const h of history) {
      totalMetersWalked += h.distanceMeters || 0;
      destCountMap[h.toLocationName] = (destCountMap[h.toLocationName] || 0) + 1;
      if (h.routeType && routeTypeMap[h.routeType] !== undefined) {
        routeTypeMap[h.routeType]++;
      }
    }

    const popularDestinations = Object.entries(destCountMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    const availableRooms = rooms.filter((r) => r.status === 'available').length;
    const occupiedRooms = rooms.filter((r) => r.status === 'occupied').length;
    const reservedRooms = rooms.filter((r) => r.status === 'reserved').length;
    const maintenanceRooms = rooms.filter((r) => r.status === 'maintenance').length;

    return {
      totalBuildings: buildings.length,
      totalRooms: rooms.length,
      totalTrips,
      totalMetersWalked,
      popularDestinations,
      routeTypeBreakdown: routeTypeMap,
      roomAvailability: {
        available: availableRooms,
        occupied: occupiedRooms,
        reserved: reservedRooms,
        maintenance: maintenanceRooms,
        occupancyRate: rooms.length > 0 ? Math.round(((occupiedRooms + reservedRooms) / rooms.length) * 100) : 0,
      },
      totalQRCount: qrLocations.length,
      activeQRCount: qrLocations.filter((q) => q.isActive).length,
    };
  }
}

export const storage = new StorageService();
