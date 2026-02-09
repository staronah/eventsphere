
import React from 'react';

interface HostSelectionModalProps {
  onClose: () => void;
  onSelectVenue: () => void;
  onSelectVendor: () => void;
}

const HostSelectionModal: React.FC<HostSelectionModalProps> = ({ onClose, onSelectVenue, onSelectVendor }) => {
  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={onClose}></div>
      
      <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 md:p-12">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Partner with Us</h2>
              <p className="text-slate-500 font-medium mt-1">Choose how you'd like to join the marketplace</p>
            </div>
            <button onClick={onClose} className="p-2 text-slate-400 hover:text-slate-600 transition-colors bg-slate-50 rounded-full">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <button 
              onClick={onSelectVenue}
              className="group relative flex flex-col p-8 bg-indigo-50 border-2 border-indigo-100 rounded-3xl text-left transition-all hover:bg-indigo-600 hover:border-indigo-600 hover:shadow-xl hover:shadow-indigo-200 active:scale-[0.98]"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-4 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-white transition-colors">Event Venue</h3>
              <p className="text-slate-500 text-sm font-medium mt-1 group-hover:text-indigo-100 transition-colors">List your hall, garden, or banquet space for events.</p>
              <div className="mt-6 flex items-center gap-2 text-indigo-600 font-black text-xs uppercase tracking-widest group-hover:text-white transition-colors">
                Start Hosting 
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </button>

            <button 
              onClick={onSelectVendor}
              className="group relative flex flex-col p-8 bg-slate-50 border-2 border-slate-100 rounded-3xl text-left transition-all hover:bg-slate-900 hover:border-slate-900 hover:shadow-xl hover:shadow-slate-200 active:scale-[0.98]"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-600 shadow-sm mb-4 group-hover:bg-slate-800 group-hover:text-white transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-black text-slate-900 group-hover:text-white transition-colors">Vendor Service</h3>
              <p className="text-slate-500 text-sm font-medium mt-1 group-hover:text-slate-300 transition-colors">Register as a caterer, photographer, usher, or logistics partner.</p>
              <div className="mt-6 flex items-center gap-2 text-slate-600 font-black text-xs uppercase tracking-widest group-hover:text-white transition-colors">
                Join Marketplace
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </div>
            </button>
          </div>
        </div>
        
        <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Powered by EventSphere Nigeria Partner Program</p>
        </div>
      </div>
    </div>
  );
};

export default HostSelectionModal;