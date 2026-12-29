import React, { useState } from 'react';
import QRCode from 'qrcode';
import {
  ShieldCheck,
  DoorOpen,
  Building2,
  Users,
  Compass,
  QrCode,
  FileJson,
  Upload,
  Download,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  Layers,
} from 'lucide-react';
import { useCampusData } from '../../context/CampusDataContext';
import { Room, Faculty, QRLocation, CrowdLevel, Building } from '../../types';

export const AdminControlCenterPage: React.FC = () => {
  const {
    buildings,
    floors,
    rooms,
    faculty,
    qrLocations,
    edges,
    saveRoom,
    deleteRoom,
    saveFaculty,
    deleteFaculty,
    saveBuilding,
    deleteBuilding,
    saveQRLocation,
    toggleQRStatus,
    updateCrowdLevel,
    importCampusJSON,
    resetToFactory,
  } = useCampusData();

  const [activeTab, setActiveTab] = useState<
    'rooms' | 'buildings' | 'faculty' | 'crowd' | 'qr' | 'import_export'
  >('rooms');

  // Room modal form state
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [roomNumber, setRoomNumber] = useState('');
  const [roomName, setRoomName] = useState('');
  const [roomDept, setRoomDept] = useState('Computer Science');
  const [roomCapacity, setRoomCapacity] = useState('40');
  const [roomStatus, setRoomStatus] = useState<Room['status']>('available');
  const [roomBuildingId, setRoomBuildingId] = useState(buildings[0]?.id || 'b-main');
  const [roomFloorId, setRoomFloorId] = useState(floors[0]?.id || 'f-main-0');
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);

  // QR Generation state
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [selectedQRForPreview, setSelectedQRForPreview] = useState<QRLocation | null>(null);
  const [newQRLabel, setNewQRLabel] = useState('');
  const [newQRCode, setNewQRCode] = useState('');
  const [newQRNodeId, setNewQRNodeId] = useState('node-m0-ent');

  // JSON import state
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<{ success?: boolean; message?: string } | null>(
    null
  );

  // Open Room Modal for Create or Edit
  const openRoomModal = (room?: Room) => {
    if (room) {
      setEditingRoomId(room.id);
      setRoomNumber(room.number);
      setRoomName(room.name);
      setRoomDept(room.department);
      setRoomCapacity(String(room.capacity));
      setRoomStatus(room.status);
      setRoomBuildingId(room.buildingId);
      setRoomFloorId(room.floorId);
    } else {
      setEditingRoomId(null);
      setRoomNumber(`M-${Math.floor(100 + Math.random() * 900)}`);
      setRoomName('New Research Laboratory');
      setRoomDept('Computer Science');
      setRoomCapacity('35');
      setRoomStatus('available');
      setRoomBuildingId(buildings[0]?.id || 'b-main');
      setRoomFloorId(floors[0]?.id || 'f-main-0');
    }
    setShowRoomModal(true);
  };

  const handleSaveRoom = (e: React.FormEvent) => {
    e.preventDefault();
    const newRoom: Room = {
      id: editingRoomId || 'rm-' + Date.now(),
      buildingId: roomBuildingId,
      floorId: roomFloorId,
      number: roomNumber,
      name: roomName,
      department: roomDept,
      capacity: Number(roomCapacity) || 30,
      type: 'lab',
      status: roomStatus,
      facilities: ['High Speed LAN', 'Air Conditioned', 'Whiteboard'],
      coordinates: { x: 100, y: 100, width: 140, height: 100 },
      doorNodeId: 'node-m0-hall-center',
    };
    saveRoom(newRoom);
    setShowRoomModal(false);
  };

  // Generate QR Code Preview using `qrcode` library
  const handleGenerateQRPreview = async (qr: QRLocation) => {
    setSelectedQRForPreview(qr);
    try {
      const url = await QRCode.toDataURL(qr.code, {
        width: 300,
        margin: 2,
        color: {
          dark: '#142D24',
          light: '#FFFFFF',
        },
      });
      setQrCodeDataUrl(url);
    } catch (err) {
      console.error('Error generating QR:', err);
    }
  };

  const handleAddNewQR = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQRCode.trim() || !newQRLabel.trim()) return;

    const newLoc: QRLocation = {
      id: 'qr-' + Date.now(),
      code: newQRCode.trim().toUpperCase(),
      label: newQRLabel.trim(),
      buildingId: 'b-main',
      floorId: 'f-main-0',
      nodeId: newQRNodeId,
      description: 'Physical plaque mounted at corridor door',
      createdAt: new Date().toISOString(),
      isActive: true,
    };
    saveQRLocation(newLoc);
    setNewQRCode('');
    setNewQRLabel('');
    handleGenerateQRPreview(newLoc);
  };

  const handleExportJSON = () => {
    const data = JSON.stringify(
      {
        campus: 'Apex Institute of Technology',
        buildings,
        floors,
        rooms,
        faculty,
        qrLocations,
      },
      null,
      2
    );
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `uninav_campus_export_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!importText.trim()) return;
    const res = importCampusJSON(importText, 'Admin Imported JSON Dataset');
    setImportStatus(res);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
            <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#10B981]" />
              Admin Control Center & Data Management
            </h2>
          </div>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Configure buildings, rooms, live crowd congestion levels, QR physical markers, and data imports.
          </p>
        </div>

        {/* Tab Switcher Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]">
          {[
            { id: 'rooms', label: 'Rooms' },
            { id: 'buildings', label: 'Buildings' },
            { id: 'faculty', label: 'Faculty' },
            { id: 'crowd', label: 'Crowd Congestion' },
            { id: 'qr', label: 'QR Markers' },
            { id: 'import_export', label: 'Import/Export' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#10B981] text-white shadow-xs'
                  : 'text-[#718078] dark:text-[#A7B5AC] hover:text-[#17231D] dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: ROOMS MANAGEMENT */}
      {activeTab === 'rooms' && (
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <DoorOpen className="w-4 h-4 text-[#10B981]" />
              <span>Campus Rooms Directory ({rooms.length} Total)</span>
            </h3>
            <button
              onClick={() => openRoomModal()}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Room</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F8F7F0] dark:bg-[#101A15] text-[#718078] dark:text-[#A7B5AC] font-bold uppercase tracking-wider">
                <tr>
                  <th className="p-3 rounded-l-xl">Room No.</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Capacity</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-r-xl text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4EAE5] dark:divide-[#304439]">
                {rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-[#F8F7F0]/60 dark:hover:bg-[#101A15]/40 transition">
                    <td className="p-3 font-mono font-bold text-[#10B981]">{room.number}</td>
                    <td className="p-3 font-semibold text-[#142D24] dark:text-[#F3F7F4]">{room.name}</td>
                    <td className="p-3 text-[#718078] dark:text-[#A7B5AC]">{room.department}</td>
                    <td className="p-3 font-semibold">{room.capacity}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          room.status === 'available'
                            ? 'bg-[#DCEFE4] text-[#142D24]'
                            : room.status === 'occupied'
                            ? 'bg-red-100 text-red-800'
                            : room.status === 'reserved'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {room.status}
                      </span>
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button
                        onClick={() => openRoomModal(room)}
                        className="p-1 rounded text-[#718078] hover:text-[#10B981]"
                        title="Edit Room"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm(`Delete room ${room.number}?`)) deleteRoom(room.id);
                        }}
                        className="p-1 rounded text-red-500 hover:text-red-700"
                        title="Delete Room"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: BUILDINGS MANAGEMENT */}
      {activeTab === 'buildings' && (
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#10B981]" />
              <span>Campus Buildings ({buildings.length})</span>
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {buildings.map((b) => (
              <div
                key={b.id}
                className="p-4 rounded-xl border border-[#E4EAE5] dark:border-[#304439] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4]">{b.name}</h4>
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981]">
                    {b.code}
                  </span>
                </div>
                <p className="text-xs text-[#718078] dark:text-[#A7B5AC] leading-relaxed">
                  {b.description}
                </p>
                <div className="pt-2 text-[11px] text-[#142D24] dark:text-[#DCEFE4] flex items-center justify-between">
                  <span>Floors: {b.floorsCount}</span>
                  <span>Rooms: {b.totalRooms}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: LIVE CROWD CONGESTION MANAGEMENT */}
      {activeTab === 'crowd' && (
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div>
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#10B981]" />
              <span>Crowd Congestion & Walkable Corridor Weights</span>
            </h3>
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
              Simulate crowd spikes or corridor maintenance blocks. Changing these values immediately redirects users choosing "Less Crowded Route"!
            </p>
          </div>

          <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
            {edges.slice(0, 15).map((edge) => (
              <div
                key={edge.id}
                className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <span className="font-bold font-mono text-[#10B981]">{edge.id}</span>
                  <p className="text-[#17231D] dark:text-[#F3F7F4] font-medium mt-0.5">
                    {edge.sourceNodeId} ↔ {edge.targetNodeId} ({edge.distance}m)
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  {(['low', 'moderate', 'high', 'blocked'] as CrowdLevel[]).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => updateCrowdLevel(edge.id, lvl)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition cursor-pointer ${
                        edge.crowdLevel === lvl
                          ? lvl === 'high'
                            ? 'bg-red-600 text-white'
                            : lvl === 'moderate'
                            ? 'bg-amber-500 text-white'
                            : lvl === 'blocked'
                            ? 'bg-gray-700 text-white'
                            : 'bg-emerald-600 text-white'
                          : 'bg-[#F8F7F0] dark:bg-[#101A15] text-[#718078] hover:text-[#17231D]'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: QR CODE PLAQUES & DOWNLOAD */}
      {activeTab === 'qr' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Create new QR Form (5 cols) */}
          <div className="md:col-span-5 bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
              <QrCode className="w-4 h-4 text-[#10B981]" />
              <span>Create New QR Plaque</span>
            </h3>

            <form onSubmit={handleAddNewQR} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Unique Code Identifier
                </label>
                <input
                  type="text"
                  value={newQRCode}
                  onChange={(e) => setNewQRCode(e.target.value)}
                  placeholder="e.g. UNINAV-TIW-1F-STUDIO"
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] font-mono text-xs focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Plaque Location Label
                </label>
                <input
                  type="text"
                  value={newQRLabel}
                  onChange={(e) => setNewQRLabel(e.target.value)}
                  placeholder="e.g. Software Studio 101 Entrance"
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] text-xs focus:outline-none focus:border-[#10B981]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-bold text-xs transition shadow cursor-pointer"
              >
                Generate & Register Plaque
              </button>
            </form>

            {/* QR Preview & Download */}
            {qrCodeDataUrl && selectedQRForPreview && (
              <div className="pt-4 border-t border-[#E4EAE5] dark:border-[#304439] text-center space-y-3">
                <span className="text-xs font-bold text-[#142D24] dark:text-[#F3F7F4] block">
                  {selectedQRForPreview.label}
                </span>
                <img
                  src={qrCodeDataUrl}
                  alt="QR Code"
                  className="w-44 h-44 mx-auto rounded-xl p-2 bg-white border border-[#E4EAE5] shadow"
                />
                <a
                  href={qrCodeDataUrl}
                  download={`${selectedQRForPreview.code}.png`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142D24] dark:bg-[#10B981] text-white text-xs font-bold transition"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Print PNG</span>
                </a>
              </div>
            )}
          </div>

          {/* List of Registered QRs (7 cols) */}
          <div className="md:col-span-7 bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-3">
            <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4]">
              Active Campus QR Plaques ({qrLocations.length})
            </h3>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1 text-xs">
              {qrLocations.map((qr) => (
                <div
                  key={qr.id}
                  className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#142D24] dark:text-[#F3F7F4]">{qr.label}</span>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#10B981]">
                        {qr.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                      {qr.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleGenerateQRPreview(qr)}
                      className="px-2.5 py-1 rounded-lg bg-[#DCEFE4] dark:bg-[#142D24] text-[#142D24] dark:text-[#34D399] font-bold text-[10px]"
                    >
                      View QR
                    </button>
                    <button
                      onClick={() => toggleQRStatus(qr.id)}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                        qr.isActive ? 'text-[#10B981]' : 'text-red-500'
                      }`}
                    >
                      {qr.isActive ? 'Active' : 'Disabled'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: DATA MANAGEMENT & JSON/CSV IMPORT */}
      {activeTab === 'import_export' && (
        <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
                <FileJson className="w-4 h-4 text-[#10B981]" />
                <span>Spatial Dataset Import & Export</span>
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                Import college research datasets (Anyplace, ITLP, BIM, or OpenStreetMap) with verification tagging.
              </p>
            </div>
            <button
              onClick={handleExportJSON}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142D24] dark:bg-[#10B981] text-white text-xs font-bold transition shadow cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Full Campus JSON</span>
            </button>
          </div>

          <form onSubmit={handleImportSubmit} className="space-y-3">
            <textarea
              rows={8}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={`Paste valid UNINAV JSON dataset with { "rooms": [...], "faculty": [...] }`}
              className="w-full p-3 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] font-mono text-xs text-[#17231D] dark:text-[#F3F7F4] focus:outline-none focus:border-[#10B981]"
            />
            <div className="flex items-center justify-between">
              {importStatus && (
                <span
                  className={`text-xs font-bold ${
                    importStatus.success ? 'text-[#10B981]' : 'text-red-500'
                  }`}
                >
                  {importStatus.message}
                </span>
              )}
              <button
                type="submit"
                className="ml-auto px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow"
              >
                <Upload className="w-4 h-4" />
                <span>Import Dataset</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Room Add/Edit Modal */}
      {showRoomModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-white dark:bg-[#1C2B23] p-6 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-2xl space-y-4">
            <h3 className="font-extrabold text-base text-[#142D24] dark:text-[#F3F7F4]">
              {editingRoomId ? 'Edit Room Record' : 'Create New Room'}
            </h3>

            <form onSubmit={handleSaveRoom} className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Room Number
                </label>
                <input
                  type="text"
                  value={roomNumber}
                  onChange={(e) => setRoomNumber(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439] font-bold"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Room Name
                </label>
                <input
                  type="text"
                  value={roomName}
                  onChange={(e) => setRoomName(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                    Department
                  </label>
                  <input
                    type="text"
                    value={roomDept}
                    onChange={(e) => setRoomDept(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                    Capacity
                  </label>
                  <input
                    type="number"
                    value={roomCapacity}
                    onChange={(e) => setRoomCapacity(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-[#718078] dark:text-[#A7B5AC] block mb-1">
                  Live Availability Status
                </label>
                <select
                  value={roomStatus}
                  onChange={(e) => setRoomStatus(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl bg-[#F8F7F0] dark:bg-[#101A15] border border-[#E4EAE5] dark:border-[#304439]"
                >
                  <option value="available">Available</option>
                  <option value="occupied">Occupied</option>
                  <option value="reserved">Reserved</option>
                  <option value="maintenance">Maintenance</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowRoomModal(false)}
                  className="px-4 py-2 rounded-xl border border-[#E4EAE5] dark:border-[#304439] text-[#718078]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white font-bold"
                >
                  Save Room
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
