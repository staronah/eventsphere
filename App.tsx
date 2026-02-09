
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import HallCard from './components/HallCard';
import VendorCard from './components/VendorCard';
import BottomNav from './components/BottomNav';
import SplashScreen from './components/SplashScreen';
import Login from './components/Login';
import SignUp from './components/SignUp';
import AdminDashboard from './components/AdminDashboard';
import Schedule from './components/Schedule';
import NearbyVendors from './components/NearbyVendors';
import { Hall, Vendor, EventType, VendorCategory, Booking, DaySchedule } from './types';
import { MOCK_HALLS, MOCK_VENDORS, Icons } from './constants';

type AppView = 'splash' | 'home' | 'login' | 'signup' | 'admin' | 'schedule' | 'nearby-vendors';
type MarketplaceTab = 'venues' | 'vendors';

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
};

const formatTime12h = (time24: string) => {
  if (!time24) return '';
  const [hourStr, minuteStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${hour.toString().padStart(2, '0')}:${minuteStr} ${ampm}`;
};

// Helper to get dates relative to today for mock data
const getRelativeDate = (daysOffset: number) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  return d.toLocaleDateString();
};

const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b-mock-1',
    hallId: 'h1',
    userId: 'user-123',
    schedules: [
      { date: getRelativeDate(1), startTime: '08:00', endTime: '16:00' },
      { date: getRelativeDate(2), startTime: '10:00', endTime: '22:00' }
    ],
    status: 'confirmed'
  },
  {
    id: 'b-mock-2',
    hallId: 'h2',
    userId: 'user-456',
    schedules: [
      { date: getRelativeDate(0), startTime: '09:00', endTime: '17:00' }
    ],
    status: 'confirmed'
  }
];

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('splash');
  const [activeTab, setActiveTab] = useState<MarketplaceTab>('venues');
  const [halls, setHalls] = useState<Hall[]>(MOCK_HALLS);
  const [vendors, setVendors] = useState<Vendor[]>(MOCK_VENDORS);
  
  const [selectedHallType, setSelectedHallType] = useState<EventType | 'All'>('All');
  const [selectedVendorCat, setSelectedVendorCat] = useState<VendorCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [selectedHall, setSelectedHall] = useState<Hall | null>(null);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  
  const [isBookingsOpen, setIsBookingsOpen] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  // Persistent hall reference for the schedule -> nearby vendors flow
  const [hallInProgress, setHallInProgress] = useState<Hall | null>(null);

  const filteredHalls = useMemo(() => {
    return halls.filter(hall => {
      const q = searchQuery.toLowerCase();
      const hallTypes = Array.isArray(hall.type) ? hall.type : [hall.type];
      const matchesType = selectedHallType === 'All' || hallTypes.includes(selectedHallType as EventType);
      const matchesSearch = hall.name.toLowerCase().includes(q) || hall.location.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [halls, selectedHallType, searchQuery]);

  const filteredVendors = useMemo(() => {
    return vendors.filter(vendor => {
      const q = searchQuery.toLowerCase();
      const matchesCat = selectedVendorCat === 'All' || vendor.category === selectedVendorCat;
      const matchesSearch = vendor.name.toLowerCase().includes(q) || vendor.location.toLowerCase().includes(q) || vendor.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [vendors, selectedVendorCat, searchQuery]);

  const startSchedule = (hall: Hall) => {
    setHallInProgress(hall);
    setSelectedHall(null);
    setView('schedule');
  };

  const finalizeBooking = (details: { schedules: DaySchedule[] }) => {
    if (!hallInProgress) return;
    
    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      hallId: hallInProgress.id,
      userId: 'current-user',
      schedules: details.schedules,
      status: 'confirmed'
    };
    
    setBookings([...bookings, booking]);
    setView('nearby-vendors');
  };

  const handleBookVendor = (vendor: Vendor) => {
    const booking: Booking = {
      id: Math.random().toString(36).substr(2, 9),
      vendorId: vendor.id,
      userId: 'current-user',
      schedules: [{
        date: new Date().toLocaleDateString(),
        startTime: '09:00',
        endTime: '17:00'
      }],
      status: 'confirmed'
    };
    setBookings([...bookings, booking]);
    alert(`Successfully booked ${vendor.name}!`);
    setSelectedVendor(null);
  };

  const handleUpdateLists = (newHalls: Hall[], newVendors: Vendor[]) => {
    setHalls(newHalls);
    setVendors(newVendors);
  };

  if (view === 'splash') return <SplashScreen onComplete={() => setView('home')} />;
  if (view === 'login') return <Login onLogin={() => setView('home')} onSignUp={() => setView('signup')} onBack={() => setView('home')} />;
  if (view === 'signup') return <SignUp onSignUp={() => setView('home')} onLogin={() => setView('login')} onBack={() => setView('home')} />;
  if (view === 'admin') return <AdminDashboard onBack={() => setView('home')} initialHalls={halls} initialVendors={vendors} bookings={bookings} onUpdateLists={handleUpdateLists} />;
  
  if (view === 'schedule' && hallInProgress) {
    return <Schedule hall={hallInProgress} allBookings={bookings} onBack={() => setView('home')} onConfirm={finalizeBooking} />;
  }
  
  if (view === 'nearby-vendors' && hallInProgress) {
    return (
      <NearbyVendors 
        hall={hallInProgress} 
        vendors={vendors} 
        onBackToHome={() => { setView('home'); setHallInProgress(null); }} 
        onSelectVendor={setSelectedVendor}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-24 md:pb-0">
      <Navbar onAddListing={() => setView('admin')} onShowBookings={() => setIsBookingsOpen(true)} onShowLogin={() => setView('login')} />

      {/* Hero Section */}
      <section className="relative h-[240px] md:h-[450px] flex items-center justify-center overflow-hidden bg-indigo-950">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1920&q=80" alt="" className="w-full h-full object-cover opacity-60 scale-105" />
          <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/40 via-transparent to-slate-50/10"></div>
        </div>
        <div className="relative z-10 max-w-5xl w-full px-4 text-center">
          <h1 className="text-2xl md:text-7xl font-black text-white mb-4 md:mb-8 tracking-tighter drop-shadow-2xl">
            Host Your Perfect <span className="text-indigo-400">Event</span>
          </h1>
          <div className="bg-white p-1.5 md:p-3 rounded-xl md:rounded-full shadow-2xl flex flex-col md:flex-row items-center gap-1 md:gap-3 max-w-2xl md:max-w-4xl mx-auto">
            <div className="flex items-center gap-2 md:gap-3 px-3 md:px-6 py-2 md:py-3 w-full border-b md:border-b-0 md:border-r border-slate-100 group">
              <div className="scale-75 md:scale-100"><Icons.Search /></div>
              <input 
                type="text" 
                placeholder={activeTab === 'venues' ? "Venues in Lagos..." : "Caterers, Photogs..."}
                className="w-full bg-transparent outline-none text-slate-800 font-bold border-none focus:ring-0 text-[13px] md:text-base placeholder-slate-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="hidden md:block bg-indigo-600 text-white px-10 py-4 rounded-full font-black hover:bg-indigo-700 transition-all text-lg">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Marketplace Navigation */}
      <div className="bg-white border-b border-slate-100 sticky top-16 md:top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6 md:gap-10 h-11 md:h-16">
          <button 
            onClick={() => setActiveTab('venues')}
            className={`h-full border-b-2 font-black text-[9px] md:text-sm uppercase tracking-[0.15em] transition-all ${activeTab === 'venues' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400'}`}
          >
            Venues
          </button>
          <button 
            onClick={() => setActiveTab('vendors')}
            className={`h-full border-b-2 font-black text-[9px] md:text-sm uppercase tracking-[0.15em] transition-all ${activeTab === 'vendors' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400'}`}
          >
            Vendors & Services
          </button>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 md:py-8 w-full">
        {/* Category Filters */}
        <div className="flex overflow-x-auto gap-2 md:gap-3 pb-4 md:pb-8 no-scrollbar scroll-smooth">
          <button 
            onClick={() => activeTab === 'venues' ? setSelectedHallType('All') : setSelectedVendorCat('All')}
            className={`flex-shrink-0 px-4 md:px-7 py-1.5 md:py-3 rounded-full font-black text-[10px] md:text-sm transition-all border shadow-sm ${
              (activeTab === 'venues' ? selectedHallType === 'All' : selectedVendorCat === 'All') 
              ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-100' 
              : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-400'
            }`}
          >
            All
          </button>
          {activeTab === 'venues' ? (
            Object.values(EventType).map(type => (
              <button 
                key={type}
                onClick={() => setSelectedHallType(type)}
                className={`flex-shrink-0 px-4 md:px-7 py-1.5 md:py-3 rounded-full font-black text-[10px] md:text-sm transition-all border shadow-sm ${selectedHallType === type ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                {type}
              </button>
            ))
          ) : (
            Object.values(VendorCategory).map(cat => (
              <button 
                key={cat}
                onClick={() => setSelectedVendorCat(cat)}
                className={`flex-shrink-0 px-4 md:px-7 py-1.5 md:py-3 rounded-full font-black text-[10px] md:text-sm transition-all border shadow-sm ${selectedVendorCat === cat ? 'bg-indigo-600 text-white border-indigo-600 shadow-indigo-100' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                {cat}
              </button>
            ))
          )}
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 md:gap-8">
          {activeTab === 'venues' ? (
            filteredHalls.map(hall => <HallCard key={hall.id} hall={hall} onSelect={setSelectedHall} />)
          ) : (
            filteredVendors.map(vendor => <VendorCard key={vendor.id} vendor={vendor} onSelect={setSelectedVendor} />)
          )}
          {((activeTab === 'venues' && filteredHalls.length === 0) || (activeTab === 'vendors' && filteredVendors.length === 0)) && (
            <div className="col-span-full py-16 md:py-24 text-center bg-white rounded-2xl border border-dashed border-slate-200">
              <h3 className="text-lg md:text-2xl font-black text-slate-800">No spaces found</h3>
              <p className="text-slate-400 mt-2 text-xs md:text-base font-bold">Try adjusting your filters or location.</p>
            </div>
          )}
        </div>
      </main>

      {/* Detail Modals */}
      {(selectedHall || selectedVendor) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-4 bg-slate-900/80 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-t-3xl md:rounded-3xl w-full max-w-4xl max-h-[95vh] md:max-h-[90vh] overflow-hidden flex flex-col shadow-2xl mt-10 md:mt-0 animate-in slide-in-from-bottom-10 duration-500">
            <div className="relative h-56 md:h-80 overflow-hidden shrink-0">
              <img src={selectedHall ? selectedHall.images[0] : selectedVendor?.images[0]} className="w-full h-full object-cover" alt="" />
              <button onClick={() => {setSelectedHall(null); setSelectedVendor(null);}} className="absolute top-4 right-4 md:top-6 md:right-6 bg-black/30 p-2 md:p-3 rounded-full text-white backdrop-blur-md hover:bg-white hover:text-black transition-all">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 md:p-12 overflow-y-auto custom-scrollbar">
              <h2 className="text-2xl md:text-5xl font-black mb-2 md:mb-6 text-slate-900 tracking-tight">{selectedHall?.name || selectedVendor?.name}</h2>
              <div className="flex items-center gap-2 mb-6 md:mb-10 text-slate-400 font-black text-[11px] md:text-base uppercase tracking-widest">
                <Icons.MapPin /> {selectedHall?.location || selectedVendor?.location}
              </div>
              <p className="text-sm md:text-lg text-slate-600 leading-relaxed mb-8 md:mb-12 font-medium">{selectedHall?.description || selectedVendor?.description}</p>
              <div className="flex flex-wrap gap-2 md:gap-4 mb-10 md:mb-16">
                {selectedHall && (Array.isArray(selectedHall.type) ? selectedHall.type : [selectedHall.type]).map(f => (
                  <span key={f} className="px-3 py-1.5 md:px-5 md:py-2.5 bg-indigo-50 border border-indigo-100 rounded-full font-black text-[9px] md:text-xs text-indigo-600 uppercase tracking-widest">{f}</span>
                ))}
                {(selectedHall?.features || selectedVendor?.features || []).map(f => (
                  <span key={f} className="px-3 py-1.5 md:px-5 md:py-2.5 bg-slate-50 border border-slate-100 rounded-full font-black text-[9px] md:text-xs text-slate-500 uppercase tracking-widest">{f}</span>
                ))}
              </div>
              
              <div className="bg-slate-50 p-6 md:p-10 rounded-2xl md:rounded-[2.5rem] flex flex-col md:flex-row justify-between items-center gap-6 border border-slate-100">
                <div className="text-center md:text-left space-y-2">
                   <p className="text-slate-400 text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-1">Pricing Breakdown</p>
                   {selectedHall ? (
                     <div className="flex flex-col gap-1">
                        {selectedHall.pricePerHour && (
                          <div className="flex justify-between md:justify-start items-center gap-4">
                            <span className="text-slate-500 font-bold text-xs">Hourly:</span>
                            <span className="text-lg md:text-xl font-black text-slate-800">{formatCurrency(selectedHall.pricePerHour)}</span>
                          </div>
                        )}
                        {selectedHall.pricePerHalfDay && (
                          <div className="flex justify-between md:justify-start items-center gap-4">
                            <span className="text-slate-500 font-bold text-xs">Half Day:</span>
                            <span className="text-lg md:text-xl font-black text-slate-800">{formatCurrency(selectedHall.pricePerHalfDay)}</span>
                          </div>
                        )}
                        <div className="flex justify-between md:justify-start items-center gap-4">
                          <span className="text-slate-500 font-bold text-xs">Full Day:</span>
                          <span className="text-xl md:text-2xl font-black text-indigo-600">{formatCurrency(selectedHall.pricePerFullDay || selectedHall.pricePerDay)}</span>
                        </div>
                     </div>
                   ) : (
                     <div>
                       <p className="text-2xl md:text-4xl font-black text-indigo-600">{formatCurrency(selectedVendor?.startingPrice || 0)}</p>
                     </div>
                   )}
                </div>
                {selectedHall ? (
                  <button onClick={() => startSchedule(selectedHall)} className="w-full md:w-auto bg-indigo-600 text-white px-10 md:px-14 py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-xl shadow-2xl shadow-indigo-100 active:scale-95 transition-transform">Instant Reservation</button>
                ) : (
                  <button onClick={() => handleBookVendor(selectedVendor!)} className="w-full md:w-auto bg-indigo-600 text-white px-10 md:px-14 py-4 md:py-5 rounded-xl md:rounded-2xl font-black text-sm md:text-xl shadow-2xl shadow-indigo-100 active:scale-95 transition-transform">Book Service</button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {isBookingsOpen && (
        <div className="fixed inset-0 z-[110] animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsBookingsOpen(false)}></div>
          <div className="absolute right-0 bottom-0 top-0 w-full md:max-w-lg bg-white shadow-2xl flex flex-col rounded-t-3xl md:rounded-none animate-in slide-in-from-right duration-500">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
              <h2 className="text-2xl md:text-3xl font-black text-slate-900">Your Plans</h2>
              <button onClick={() => setIsBookingsOpen(false)} className="text-slate-400 p-2 hover:bg-white rounded-full transition-all">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="flex-grow p-6 md:p-8 space-y-4 md:space-y-6 overflow-y-auto bg-slate-50">
              {bookings.length > 0 ? bookings.map(b => {
                const item = b.hallId ? halls.find(h => h.id === b.hallId) : vendors.find(v => v.id === b.vendorId);
                return (
                  <div key={b.id} className="p-4 rounded-2xl border border-slate-200 bg-white flex gap-4 items-center shadow-sm hover:border-indigo-200 transition-colors">
                    <img src={item?.images[0]} className="w-14 h-14 md:w-20 md:h-20 rounded-xl object-cover" alt="" />
                    <div className="flex-grow min-w-0">
                      <h4 className="font-black text-sm md:text-lg text-slate-900 truncate">{item?.name}</h4>
                      <div className="mt-1 space-y-2">
                        {b.schedules.map((s, idx) => (
                          <div key={idx} className="bg-slate-50 rounded-lg p-2 border border-slate-100">
                            <p className="text-[10px] md:text-xs text-slate-600 font-black uppercase tracking-widest">{s.date}</p>
                            <p className="text-[9px] font-bold text-slate-400">{formatTime12h(s.startTime)} - {formatTime12h(s.endTime)}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <span className="text-green-600 font-black text-[10px] md:text-xs uppercase bg-green-50 px-2 py-1 rounded-md shrink-0 self-start mt-1">{b.status}</span>
                  </div>
                );
              }) : (
                <div className="text-center py-20 flex flex-col items-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6 text-4xl">📅</div>
                  <h3 className="text-xl font-black text-slate-900">Itinerary Empty</h3>
                  <p className="text-slate-400 font-bold mt-2 text-sm">Browse our spaces to start planning.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <BottomNav onExplore={() => { setActiveTab('venues'); setIsBookingsOpen(false); setView('home'); }} onBookings={() => setIsBookingsOpen(true)} onList={() => setView('admin')} onLogin={() => setView('login')} activeTab={isBookingsOpen ? 'bookings' : (view === 'home' ? 'explore' : 'explore')} />
    </div>
  );
};

export default App;
