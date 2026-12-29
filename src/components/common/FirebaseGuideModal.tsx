import React from 'react';
import { X, ShieldCheck, Database, Key, Server, CheckCircle2 } from 'lucide-react';

interface FirebaseGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FirebaseGuideModal: React.FC<FirebaseGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="w-full max-w-xl rounded-2xl bg-white dark:bg-[#1C2B23] p-6 shadow-2xl border border-[#E4EAE5] dark:border-[#304439] my-8 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between pb-4 border-b border-[#E4EAE5] dark:border-[#304439]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#10B981]/15 flex items-center justify-center text-[#10B981]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#142D24] dark:text-[#F3F7F4]">
                Database & Authentication Status
              </h3>
              <p className="text-xs text-[#718078] dark:text-[#A7B5AC]">
                Currently Active: <span className="text-[#10B981] font-semibold">Local Demonstration & IndexedDB Engine</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-[#718078] hover:bg-[#DCEFE4] dark:hover:bg-[#142D24] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-xs text-[#17231D] dark:text-[#F3F7F4] leading-relaxed">
          <div className="p-3.5 rounded-xl bg-[#DCEFE4]/40 dark:bg-[#142D24]/60 border border-[#10B981]/30">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-[#142D24] dark:text-[#F3F7F4]">
                  Zero Mock Prototypes: Functional Offline Database Active
                </p>
                <p className="text-[11px] text-[#718078] dark:text-[#A7B5AC] mt-0.5">
                  UNINAV is currently running with persistent browser storage (LocalStorage + IndexedDB). All buildings, rooms, nodes, faculty, QR codes, navigation history, and favourites can be added, updated, deleted, imported, and exported.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-sm text-[#142D24] dark:text-[#F3F7F4] flex items-center gap-1.5">
              <Server className="w-4 h-4 text-[#10B981]" />
              Connecting to Production Google Firebase / Firestore:
            </h4>
            <ol className="list-decimal pl-4 space-y-1.5 text-[11px] text-[#718078] dark:text-[#A7B5AC]">
              <li>Create a Firebase Project in the Firebase Console (or use Google Cloud Platform).</li>
              <li>Enable <strong>Cloud Firestore</strong> in production mode.</li>
              <li>Enable <strong>Firebase Authentication</strong> with Email/Password and Anonymous options.</li>
              <li>Provide Firebase credentials or call the environment provisioning tool.</li>
            </ol>
          </div>

          <div className="space-y-1.5">
            <h5 className="font-semibold text-xs text-[#142D24] dark:text-[#F3F7F4]">
              Recommended Firestore Security Rules:
            </h5>
            <pre className="p-3 rounded-lg bg-[#142D24] text-[#34D399] font-mono text-[10px] overflow-x-auto border border-[#304439]">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public campus maps and room directory
    match /buildings/{bId} { allow read: if true; allow write: if request.auth.token.role == 'admin'; }
    match /rooms/{rId} { allow read: if true; allow write: if request.auth.token.role == 'admin'; }
    match /navigationNodes/{nId} { allow read: if true; allow write: if request.auth.token.role == 'admin'; }
    match /qrLocations/{qId} { allow read: if true; allow write: if request.auth.token.role == 'admin'; }
    // User private history
    match /navigationHistory/{hId} { allow read, write: if request.auth != null && request.auth.uid == resource.data.userId; }
  }
}`}
            </pre>
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#142D24] dark:bg-[#10B981] text-white text-xs font-semibold hover:opacity-90 transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
