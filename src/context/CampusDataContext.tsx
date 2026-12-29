import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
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
  CrowdLevel,
} from '../types';
import { storage } from '../services/storageService';

interface CampusDataContextType {
  buildings: Building[];
  floors: Floor[];
  rooms: Room[];
  nodes: NavigationNode[];
  edges: NavigationEdge[];
  faculty: Faculty[];
  facilities: Facility[];
  qrLocations: QRLocation[];
  announcements: Announcement[];
  history: NavigationHistoryItem[];
  favourites: FavouriteLocation[];
  analytics: ReturnType<typeof storage.getAnalytics>;
  refresh: () => void;
  // Room CRUD
  saveRoom: (room: Room) => void;
  deleteRoom: (id: string) => void;
  // Faculty CRUD
  saveFaculty: (f: Faculty) => void;
  deleteFaculty: (id: string) => void;
  // Building & Floor CRUD
  saveBuilding: (b: Building) => void;
  deleteBuilding: (id: string) => void;
  saveFloor: (f: Floor) => void;
  // Announcement CRUD
  saveAnnouncement: (ann: Announcement) => void;
  deleteAnnouncement: (id: string) => void;
  // Node & Edge CRUD
  saveNode: (n: NavigationNode) => void;
  deleteNode: (id: string) => void;
  saveEdge: (e: NavigationEdge) => void;
  deleteEdge: (id: string) => void;
  // QR & Crowd
  saveQRLocation: (qr: QRLocation) => void;
  toggleQRStatus: (id: string) => void;
  updateCrowdLevel: (edgeId: string, level: CrowdLevel) => void;
  // History & Favourites
  recordNavigation: (item: NavigationHistoryItem) => void;
  deleteHistoryItem: (id: string) => void;
  clearHistory: () => void;
  toggleFavourite: (locationId: string, name: string, category: string, buildingName: string, floorName: string) => boolean;
  isFavourite: (locationId: string) => boolean;
  // Reset & Import
  resetToFactory: () => void;
  importCampusJSON: (jsonStr: string, sourceLabel: string) => { success: boolean; message: string; count: number };
}

const CampusDataContext = createContext<CampusDataContextType | undefined>(undefined);

export const CampusDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Ensure storage is initialized
  useEffect(() => {
    storage.initialize();
  }, []);

  const [dataVersion, setDataVersion] = useState(0);

  const refresh = useCallback(() => {
    setDataVersion((v) => v + 1);
  }, []);

  const buildings = storage.getBuildings();
  const floors = storage.getFloors();
  const rooms = storage.getRooms();
  const nodes = storage.getNodes();
  const edges = storage.getEdges();
  const faculty = storage.getFaculty();
  const facilities = storage.getFacilities();
  const qrLocations = storage.getQRLocations();
  const announcements = storage.getAnnouncements();
  const history = storage.getHistory();
  const favourites = storage.getFavourites();
  const analytics = storage.getAnalytics();

  const saveRoom = (room: Room) => {
    storage.saveRoom(room);
    refresh();
  };

  const deleteRoom = (id: string) => {
    storage.deleteRoom(id);
    refresh();
  };

  const saveFaculty = (f: Faculty) => {
    storage.saveFaculty(f);
    refresh();
  };

  const deleteFaculty = (id: string) => {
    storage.deleteFaculty(id);
    refresh();
  };

  const saveBuilding = (b: Building) => {
    storage.saveBuilding(b);
    refresh();
  };

  const deleteBuilding = (id: string) => {
    storage.deleteBuilding(id);
    refresh();
  };

  const saveFloor = (f: Floor) => {
    storage.saveFloor(f);
    refresh();
  };

  const saveAnnouncement = (ann: Announcement) => {
    storage.saveAnnouncement(ann);
    refresh();
  };

  const deleteAnnouncement = (id: string) => {
    storage.deleteAnnouncement(id);
    refresh();
  };

  const saveNode = (n: NavigationNode) => {
    storage.saveNode(n);
    refresh();
  };

  const deleteNode = (id: string) => {
    storage.deleteNode(id);
    refresh();
  };

  const saveEdge = (e: NavigationEdge) => {
    storage.saveEdge(e);
    refresh();
  };

  const deleteEdge = (id: string) => {
    storage.deleteEdge(id);
    refresh();
  };

  const saveQRLocation = (qr: QRLocation) => {
    storage.saveQRLocation(qr);
    refresh();
  };

  const toggleQRStatus = (id: string) => {
    const list = storage.getQRLocations();
    const item = list.find((q) => q.id === id);
    if (item) {
      item.isActive = !item.isActive;
      storage.saveQRLocation(item);
      refresh();
    }
  };

  const updateCrowdLevel = (edgeId: string, level: CrowdLevel) => {
    storage.addCrowdReport({
      id: 'cr-' + Date.now(),
      buildingId: 'b-main',
      floorId: 'f-main-0',
      edgeOrAreaId: edgeId,
      crowdLevel: level,
      reportedAt: new Date().toISOString(),
      source: 'MANUALLY UPDATED DATA',
    });
    refresh();
  };

  const recordNavigation = (item: NavigationHistoryItem) => {
    storage.addHistoryItem(item);
    refresh();
  };

  const deleteHistoryItem = (id: string) => {
    storage.deleteHistoryItem(id);
    refresh();
  };

  const clearHistory = () => {
    storage.clearHistory();
    refresh();
  };

  const isFavourite = (locationId: string): boolean => {
    return favourites.some((f) => f.locationId === locationId);
  };

  const toggleFavourite = (
    locationId: string,
    name: string,
    category: string,
    buildingName: string,
    floorName: string
  ): boolean => {
    if (isFavourite(locationId)) {
      storage.removeFavourite(locationId, 'user-student-demo');
      refresh();
      return false;
    } else {
      storage.addFavourite({
        id: 'fav-' + Date.now(),
        userId: 'user-student-demo',
        locationId,
        name,
        category,
        buildingName,
        floorName,
        addedAt: new Date().toISOString().split('T')[0],
      });
      refresh();
      return true;
    }
  };

  const resetToFactory = () => {
    storage.resetToFactory();
    refresh();
  };

  const importCampusJSON = (jsonStr: string, sourceLabel: string) => {
    const res = storage.importCampusJSON(jsonStr, sourceLabel);
    refresh();
    return res;
  };

  return (
    <CampusDataContext.Provider
      value={{
        buildings,
        floors,
        rooms,
        nodes,
        edges,
        faculty,
        facilities,
        qrLocations,
        announcements,
        history,
        favourites,
        analytics,
        refresh,
        saveRoom,
        deleteRoom,
        saveFaculty,
        deleteFaculty,
        saveBuilding,
        deleteBuilding,
        saveFloor,
        saveAnnouncement,
        deleteAnnouncement,
        saveNode,
        deleteNode,
        saveEdge,
        deleteEdge,
        saveQRLocation,
        toggleQRStatus,
        updateCrowdLevel,
        recordNavigation,
        deleteHistoryItem,
        clearHistory,
        toggleFavourite,
        isFavourite,
        resetToFactory,
        importCampusJSON,
      }}
    >
      {children}
    </CampusDataContext.Provider>
  );
};

export const useCampusData = (): CampusDataContextType => {
  const context = useContext(CampusDataContext);
  if (!context) {
    throw new Error('useCampusData must be used within a CampusDataProvider');
  }
  return context;
};
