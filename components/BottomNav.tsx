
import React from 'react';
import { Icons } from '../constants';

interface BottomNavProps {
  onExplore: () => void;
  onBookings: () => void;
  onList: () => void;
  onLogin: () => void;
  activeTab: 'explore' | 'bookings';
}

const BottomNav: React.FC<BottomNavProps> = ({ onExplore, onBookings, onList, onLogin, activeTab }) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-lg border-t border-slate-100 z-[80] pb-safe-area-inset-bottom shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center h-14">
        <button 
          onClick={onExplore}
          className={`flex flex-col items-center gap-0.5 transition-all ${activeTab === 'explore' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <div className="scale-90"><Icons.Search /></div>
          <span className="text-[8px] font-black uppercase tracking-widest">Explore</span>
        </button>
        
        <button 
          onClick={onBookings}
          className={`flex flex-col items-center gap-0.5 transition-all ${activeTab === 'bookings' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <div className="scale-90"><Icons.Calendar /></div>
          <span className="text-[8px] font-black uppercase tracking-widest">Bookings</span>
        </button>

        <button 
          onClick={onList}
          className="flex flex-col items-center gap-0.5 -mt-6"
        >
          <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-indigo-100 border-[3px] border-white active:scale-90 transition-transform">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest text-slate-400">Host</span>
        </button>

        <button 
          onClick={onLogin}
          className="flex flex-col items-center gap-0.5 text-slate-400"
        >
          <div className="w-5 h-5 rounded-full overflow-hidden border border-slate-200">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
          </div>
          <span className="text-[8px] font-black uppercase tracking-widest">Profile</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;
