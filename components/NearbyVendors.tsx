
import React from 'react';
import { Hall, Vendor } from '../types';
import VendorCard from './VendorCard';
import { Icons } from '../constants';

interface NearbyVendorsProps {
  hall: Hall;
  vendors: Vendor[];
  onBackToHome: () => void;
  onSelectVendor: (vendor: Vendor) => void;
}

const NearbyVendors: React.FC<NearbyVendorsProps> = ({ hall, vendors, onBackToHome, onSelectVendor }) => {
  // Extract city/area for filtering
  const hallLocation = hall.location.toLowerCase();
  
  const filteredVendors = vendors.filter(v => {
    const vLoc = v.location.toLowerCase();
    // Simplified proximity check: same city/area string match
    return vLoc.includes(hallLocation.split(',')[0].trim()) || hallLocation.includes(vLoc.split(',')[0].trim());
  });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-in fade-in slide-in-from-right duration-300">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-sm">E</div>
          <h1 className="text-lg font-black text-slate-900 tracking-tight">Booking Confirmed!</h1>
        </div>
        <button onClick={onBackToHome} className="text-xs font-black text-indigo-600 uppercase tracking-widest px-4 py-2 bg-indigo-50 rounded-full">Done</button>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 md:px-8 py-8">
        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-xl shadow-slate-200/50 mb-10 border border-slate-100 overflow-hidden relative">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 mb-4">You're all set at <span className="text-indigo-600">{hall.name}</span>!</h2>
          <p className="text-slate-500 font-medium max-w-2xl leading-relaxed mb-6">
            Your space is reserved. To make your event a success, here are premium vendors specifically located in or near <span className="text-slate-900 font-bold">{hall.location.split(',')[0]}</span> who can assist you.
          </p>
          <div className="flex gap-4">
            <div className="px-4 py-2 bg-slate-100 rounded-full flex items-center gap-2">
              <div className="scale-75"><Icons.MapPin /></div>
              <span className="text-xs font-black text-slate-600 uppercase tracking-widest">{hall.location.split(',')[0]} Nearby</span>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Recommended Local Partners</h3>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-8">
            {filteredVendors.length > 0 ? (
              filteredVendors.map(vendor => (
                <VendorCard key={vendor.id} vendor={vendor} onSelect={onSelectVendor} />
              ))
            ) : (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">No local vendors found matching this exact spot.</p>
                <p className="text-slate-500 mt-2">Try looking at our general vendor list!</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default NearbyVendors;