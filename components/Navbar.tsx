
import React from 'react';

interface NavbarProps {
  onAddListing: () => void;
  onShowBookings: () => void;
  onShowLogin: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAddListing, onShowBookings, onShowLogin }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 border-b border-slate-200 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200">E</div>
            <span className="text-xl font-black tracking-tighter text-slate-900">EventSphere</span>
          </div>

          {/* Desktop Menu Only */}
          <div className="hidden md:flex items-center space-x-10">
            <button onClick={onShowBookings} className="text-slate-600 hover:text-indigo-600 font-bold text-sm tracking-tight transition-all">My Bookings</button>
            <button onClick={onShowLogin} className="text-slate-600 hover:text-indigo-600 font-bold text-sm tracking-tight transition-all">Login</button>
            <button 
              onClick={onAddListing}
              className="bg-indigo-600 text-white px-7 py-3 rounded-full font-black text-sm hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
            >
              List Your Space
            </button>
          </div>

          {/* Mobile Profile Placeholder or simplified view */}
          <div className="md:hidden" onClick={onShowLogin}>
            <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden">
               <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;