import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5Qrcode, Html5QrcodeCameraScanConfig } from 'html5-qrcode';
import {
  QrCode,
  Camera,
  CameraOff,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  Navigation,
  MapPin,
  Building,
  Layers,
  History,
  ShieldCheck,
} from 'lucide-react';
import { useCampusData } from '../context/CampusDataContext';
import { useLanguage } from '../context/LanguageContext';
import { QRLocation } from '../types';

export const QRScannerPage: React.FC = () => {
  const { qrLocations, buildings, floors, nodes } = useCampusData();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [isScanning, setIsScanning] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scannedResult, setScannedResult] = useState<QRLocation | null>(null);
  const [cameras, setCameras] = useState<Array<{ id: string; label: string }>>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string>('');
  const [recentScans, setRecentScans] = useState<QRLocation[]>([]);

  const html5QrCodeRef = useRef<Html5Qrcode | null>(null);

  // Enumerate cameras on mount
  useEffect(() => {
    Html5Qrcode.getCameras()
      .then((devices) => {
        if (devices && devices.length > 0) {
          setCameras(devices);
          // Prefer back camera if available
          const backCam = devices.find(
            (d) => d.label.toLowerCase().includes('back') || d.label.toLowerCase().includes('rear')
          );
          setSelectedCameraId(backCam ? backCam.id : devices[0].id);
        }
      })
      .catch((err) => {
        console.warn('Unable to enumerate cameras:', err);
      });

    return () => {
      stopScanner();
    };
  }, []);

  const startScanner = async () => {
    setCameraError(null);
    setScannedResult(null);

    try {
      const qrRegionId = 'uninav-qr-reader';
      const html5QrCode = new Html5Qrcode(qrRegionId);
      html5QrCodeRef.current = html5QrCode;

      const config: Html5QrcodeCameraScanConfig = {
        fps: 10,
        qrbox: { width: 250, height: 250 },
        aspectRatio: 1.0,
      };

      const cameraIdToUse = selectedCameraId || { facingMode: 'environment' };

      await html5QrCode.start(
        cameraIdToUse,
        config,
        (decodedText) => {
          handleScannedData(decodedText);
        },
        () => {
          // Frame scan pass without QR
        }
      );

      setIsScanning(true);
    } catch (err: any) {
      console.error('Failed to start QR scanner:', err);
      setCameraError(
        err.message ||
          'Camera access failed. Please ensure camera permissions are granted and the page is running in a secure HTTPS or localhost context.'
      );
      setIsScanning(false);
    }
  };

  const stopScanner = async () => {
    if (html5QrCodeRef.current && html5QrCodeRef.current.isScanning) {
      try {
        await html5QrCodeRef.current.stop();
        html5QrCodeRef.current.clear();
      } catch (e) {
        console.warn('Error stopping QR scanner:', e);
      }
    }
    setIsScanning(false);
  };

  const handleScannedData = (text: string) => {
    // Look up location by code or ID
    const found = qrLocations.find(
      (q) => q.code.toUpperCase() === text.trim().toUpperCase() || q.id === text.trim()
    );

    if (found) {
      setScannedResult(found);
      setRecentScans((prev) => [found, ...prev.filter((p) => p.id !== found.id)].slice(0, 5));
      stopScanner();
    } else {
      setCameraError(
        `Scanned code "${text}" does not match any registered UNINAV indoor campus plaque. Please try another code.`
      );
    }
  };

  const handleSwitchCamera = async () => {
    if (cameras.length <= 1) return;
    const currentIdx = cameras.findIndex((c) => c.id === selectedCameraId);
    const nextIdx = (currentIdx + 1) % cameras.length;
    setSelectedCameraId(cameras[nextIdx].id);

    if (isScanning) {
      await stopScanner();
      setTimeout(() => startScanner(), 300);
    }
  };

  const handleSelectLocation = (qr: QRLocation) => {
    setScannedResult(qr);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2">
            <QrCode className="w-6 h-6 text-[#10B981]" />
            Real Physical QR Code Scanner
          </h2>
          <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
            Scan campus wall plaques to instantly calibrate your starting location for accurate indoor positioning.
          </p>
        </div>

        {cameras.length > 1 && (
          <button
            onClick={handleSwitchCamera}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E4EAE5] dark:border-[#304439] text-xs font-semibold hover:bg-[#DCEFE4] dark:hover:bg-[#142D24] transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#10B981]" />
            <span>Switch Camera ({cameras.length})</span>
          </button>
        )}
      </div>

      {/* Camera & Scanner Viewport */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-7 space-y-4">
          <div className="relative bg-black rounded-2xl overflow-hidden border border-[#E4EAE5] dark:border-[#304439] min-h-[340px] flex flex-col items-center justify-center p-4 shadow-inner">
            {/* Real HTML5-QRCode Target Element */}
            <div
              id="uninav-qr-reader"
              className={`w-full max-w-[320px] ${isScanning ? 'block' : 'hidden'}`}
            />

            {!isScanning && !scannedResult && (
              <div className="text-center p-6 space-y-3">
                <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto text-[#34D399]">
                  <Camera className="w-8 h-8" />
                </div>
                <h4 className="text-sm font-bold text-white">Camera is currently idle</h4>
                <p className="text-xs text-white/60 max-w-xs leading-relaxed">
                  Requires browser camera permission in HTTPS or localhost. Scan physical QR tags placed outside campus entrances and room doorways.
                </p>
                <button
                  onClick={startScanner}
                  className="px-5 py-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition shadow-lg inline-flex items-center gap-2 cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  <span>Start Camera Scanner</span>
                </button>
              </div>
            )}

            {isScanning && (
              <button
                onClick={stopScanner}
                className="mt-4 px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow cursor-pointer flex items-center gap-1.5"
              >
                <CameraOff className="w-4 h-4" />
                <span>Stop Camera</span>
              </button>
            )}
          </div>

          {/* Camera Error Message */}
          {cameraError && (
            <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-300 dark:border-red-800 text-xs text-red-800 dark:text-red-300 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{cameraError}</p>
            </div>
          )}

          {/* Scanned Success Confirmation Card */}
          {scannedResult && (
            <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-[#142D24] border-2 border-[#10B981] shadow-md space-y-3 animate-in zoom-in-95">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#10B981]" />
                  <span className="font-extrabold text-sm text-[#142D24] dark:text-[#F3F7F4]">
                    Location Verified!
                  </span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-[#10B981]/20 text-[#10B981]">
                  {scannedResult.code}
                </span>
              </div>

              <div>
                <h4 className="font-bold text-base text-[#142D24] dark:text-[#F3F7F4]">
                  {scannedResult.label}
                </h4>
                <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mt-1">
                  {scannedResult.description}
                </p>
              </div>

              <div className="pt-2 flex flex-wrap gap-2">
                <button
                  onClick={() =>
                    navigate(
                      `/navigator?start=${scannedResult.nodeId}&qr=${encodeURIComponent(
                        scannedResult.code
                      )}`
                    )
                  }
                  className="flex-1 py-2 px-4 rounded-xl bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Set as Starting Point & Navigate</span>
                </button>
                <button
                  onClick={startScanner}
                  className="px-3 py-2 rounded-xl border border-[#10B981] text-[#142D24] dark:text-white text-xs font-bold hover:bg-[#DCEFE4] transition"
                >
                  Scan Another
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Registered Campus QR Plaques (Manual Selection Fallback) */}
        <div className="md:col-span-5 space-y-4">
          <div className="bg-white dark:bg-[#1C2B23] p-5 rounded-2xl border border-[#E4EAE5] dark:border-[#304439] shadow-xs">
            <h3 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-[#10B981]" />
              <span>Registered QR Markers (Click to Test)</span>
            </h3>
            <p className="text-xs text-[#718078] dark:text-[#A7B5AC] mb-3">
              No physical camera? You can simulate scanning any registered campus indoor QR plaque directly:
            </p>

            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {qrLocations.map((qr) => {
                const b = buildings.find((x) => x.id === qr.buildingId);
                const f = floors.find((x) => x.id === qr.floorId);
                return (
                  <div
                    key={qr.id}
                    onClick={() => handleSelectLocation(qr)}
                    className="p-3 rounded-xl border border-[#E4EAE5] dark:border-[#304439] hover:border-[#10B981] hover:bg-[#DCEFE4]/30 dark:hover:bg-[#142D24]/40 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#142D24] dark:text-[#F3F7F4] group-hover:text-[#10B981]">
                        {qr.label}
                      </span>
                      <span className="text-[9px] font-mono bg-[#142D24]/10 dark:bg-white/10 px-1.5 py-0.5 rounded text-[#142D24] dark:text-white">
                        {qr.code}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC] mt-1">
                      {b?.name} • {f?.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
