
import React, { useState, useRef } from 'react';
import { Hall, Vendor, Booking, EventType, VendorCategory } from '../types';

interface AdminDashboardProps {
  onBack: () => void;
  initialHalls: Hall[];
  initialVendors: Vendor[];
  bookings: Booking[];
  onUpdateLists: (halls: Hall[], vendors: Vendor[]) => void;
}

type DashboardTab = 'overview' | 'venues' | 'vendors' | 'inbox' | 'calendar' | 'add-venue' | 'add-vendor';

const formatTime12h = (time24: string) => {
  if (!time24) return '';
  const [hourStr, minuteStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${hour.toString().padStart(2, '0')}:${minuteStr} ${ampm}`;
};

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack, initialHalls, initialVendors, bookings, onUpdateLists }) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [halls, setHalls] = useState<Hall[]>(initialHalls);
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  
  // New Venue Form State (Full Page)
  const [newVenue, setNewVenue] = useState<Partial<Hall>>({
    name: '',
    location: '',
    capacity: 0,
    pricePerFullDay: 0,
    pricePerHour: 0,
    pricePerHalfDay: 0,
    description: '',
    images: [],
    video: undefined,
    type: EventType.PARTY
  });

  // New Vendor Form State (Full Page)
  const [newVendor, setNewVendor] = useState<Partial<Vendor>>({
    name: '',
    category: VendorCategory.CATERING,
    location: '',
    startingPrice: 0,
    description: '',
    images: []
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const vendorFileInputRef = useRef<HTMLInputElement>(null);

  const handleAddVenue = () => {
    if (!newVenue.name || !newVenue.location) return;
    const hall: Hall = {
      ...newVenue as Hall,
      id: `h-custom-${Date.now()}`,
      rating: 5.0,
      pricePerDay: newVenue.pricePerFullDay || 0,
      features: ['New Listing'],
      images: newVenue.images && newVenue.images.length > 0 ? newVenue.images : ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80']
    };
    const updated = [hall, ...halls];
    setHalls(updated);
    onUpdateLists(updated, vendors);
    setActiveTab('venues');
    setNewVenue({ name: '', location: '', capacity: 0, pricePerFullDay: 0, images: [] });
  };

  const handleAddVendor = () => {
    if (!newVendor.name || !newVendor.location) return;
    const vendor: Vendor = {
      ...newVendor as Vendor,
      id: `v-custom-${Date.now()}`,
      rating: 5.0,
      features: ['Verified Partner'],
      images: newVendor.images && newVendor.images.length > 0 ? newVendor.images : ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80']
    };
    const updated = [vendor, ...vendors];
    setVendors(updated);
    onUpdateLists(halls, updated);
    setActiveTab('vendors');
    setNewVendor({ name: '', location: '', startingPrice: 0, images: [] });
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'image' | 'video' | 'vendor-image') => {
    const files = e.target.files;
    if (!files) return;

    if (type === 'image') {
      const remainingSlots = 5 - (newVenue.images?.length || 0);
      const filesArray = Array.from(files).slice(0, remainingSlots) as File[];
      filesArray.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewVenue(prev => ({ ...prev, images: [...(prev.images || []), reader.result as string] }));
        };
        reader.readAsDataURL(file);
      });
    } else if (type === 'vendor-image') {
      const remainingSlots = 5 - (newVendor.images?.length || 0);
      const filesArray = Array.from(files).slice(0, remainingSlots) as File[];
      filesArray.forEach(file => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewVendor(prev => ({ ...prev, images: [...(prev.images || []), reader.result as string] }));
        };
        reader.readAsDataURL(file);
      });
    } else {
      const file = files[0] as File;
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setNewVenue(prev => ({ ...prev, video: reader.result as string }));
        };
        reader.readAsDataURL(file);
      }
    }
  };

  // Calendar Logic
  const currentMonth = new Date();
  const calendarDays = Array.from({ length: 35 }, (_, i) => {
    const d = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), 1);
    d.setDate(d.getDate() - d.getDay() + i);
    return d;
  });

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'venues', label: 'My Venues', icon: '🏰' },
    { id: 'vendors', label: 'My Services', icon: '🛠️' },
    { id: 'inbox', label: 'Bookings Inbox', icon: '📩' },
    { id: 'calendar', label: 'Calendar', icon: '📅' },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col md:flex-row animate-in fade-in duration-300">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-72 bg-white border-r border-slate-100 p-6 flex flex-col gap-8 shadow-sm h-screen sticky top-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-200">E</div>
          <h1 className="text-xl font-black text-slate-900 tracking-tighter">Partner Hub</h1>
        </div>

        <nav className="flex flex-col gap-4">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as DashboardTab)}
              className={`flex items-center gap-3 px-5 py-4 rounded-2xl font-black text-sm transition-all relative ${
                activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-[0_8px_30px_rgba(79,70,229,0.3)] ring-4 ring-indigo-50/50' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-indigo-600'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button 
            onClick={onBack}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-slate-100 rounded-2xl font-black text-slate-400 hover:border-indigo-100 hover:text-indigo-600 hover:bg-slate-50 transition-all text-sm group"
          >
            <svg className="w-4 h-4 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Return to Store
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-6 md:p-10 lg:p-16 max-w-7xl mx-auto w-full overflow-y-auto custom-scrollbar bg-[#F8FAFC]">
        
        {activeTab === 'overview' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <header>
              <h2 className="text-5xl font-black text-slate-900 tracking-tight">Business Overview</h2>
              <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Performance & Statistics</p>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { label: 'Total Revenue', value: '₦12,450,000', change: '+12%', color: 'bg-green-50 text-green-600' },
                { label: 'Active Bookings', value: bookings.length.toString(), change: 'Stable', color: 'bg-indigo-50 text-indigo-600' },
                { label: 'Market Visibility', value: '4.9/5.0', change: 'Top Rated', color: 'bg-amber-50 text-amber-600' },
              ].map(stat => (
                <div key={stat.label} className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col justify-between h-56">
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                  <div className="flex items-end justify-between">
                    <p className="text-4xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black ${stat.color}`}>{stat.change}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-indigo-900 rounded-[3rem] p-12 md:p-16 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[120px]"></div>
              <div className="relative z-10 max-w-lg">
                <h3 className="text-4xl font-black tracking-tight mb-6">Ready to expand?</h3>
                <p className="text-indigo-200 text-lg font-medium leading-relaxed">Boost your earnings by listing more spaces or auxiliary services like catering and photography.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-6 relative z-10">
                <button onClick={() => setActiveTab('add-venue')} className="bg-white text-indigo-900 px-10 py-5 rounded-[1.5rem] font-black text-sm shadow-2xl hover:scale-105 active:scale-95 transition-all">Add New Venue</button>
                <button onClick={() => setActiveTab('add-vendor')} className="bg-white/10 text-white px-10 py-5 rounded-[1.5rem] font-black text-sm border border-white/20 hover:bg-white/20 active:scale-95 transition-all">Add Service</button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'venues' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <header className="flex justify-between items-end">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Manage Venues</h2>
                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">{halls.length} Listings Active</p>
              </div>
              <button 
                onClick={() => setActiveTab('add-venue')} 
                className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-sm shadow-[0_15px_30px_rgba(79,70,229,0.3)] hover:bg-indigo-700 active:scale-95 transition-all"
              >
                New Venue
              </button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
              {halls.map(hall => (
                <div key={hall.id} className="bg-white rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm group hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500">
                  <div className="h-64 overflow-hidden">
                    <img src={hall.images[0]} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="" />
                  </div>
                  <div className="p-10">
                    <h4 className="text-2xl font-black text-slate-900 mb-2">{hall.name}</h4>
                    <p className="text-sm text-slate-400 font-bold mb-8 uppercase tracking-widest">{hall.location.split(',')[0]}</p>
                    <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                      <span className="text-2xl font-black text-indigo-600">{formatCurrency(hall.pricePerFullDay || hall.pricePerDay)}</span>
                      <button className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 transition-colors">Edit Details</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'vendors' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
            <header className="flex justify-between items-end">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Partner Services</h2>
                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">{vendors.length} Partners Registered</p>
              </div>
              <button 
                onClick={() => setActiveTab('add-vendor')} 
                className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-black text-sm shadow-[0_15px_30px_rgba(79,70,229,0.3)] hover:bg-indigo-700 active:scale-95 transition-all"
              >
                New Service
              </button>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {vendors.map(v => (
                <div key={v.id} className="bg-white p-12 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:shadow-xl hover:shadow-slate-200 transition-all duration-500">
                  <div className="w-24 h-24 mb-6 rounded-[2rem] overflow-hidden border-4 border-slate-50 shadow-sm group-hover:scale-110 transition-transform duration-500">
                    <img src={v.images[0]} className="w-full h-full object-cover" alt="" />
                  </div>
                  <div>
                    <h4 className="text-xl font-black text-slate-900 mb-2">{v.name}</h4>
                    <p className="text-[11px] font-black text-indigo-600 uppercase tracking-[0.2em]">{v.category}</p>
                  </div>
                </div>
              ))}
              {vendors.length === 0 && (
                <div className="col-span-full py-24 bg-white border-2 border-dashed border-slate-200 rounded-[3rem] flex flex-col items-center justify-center text-slate-400">
                  <p className="text-lg font-black uppercase tracking-widest">No services listed yet</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'add-vendor' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto pb-20">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Register Service</h2>
                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Join the premier Nigerian vendor marketplace</p>
              </div>
              <button onClick={() => setActiveTab('vendors')} className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-slate-400 hover:text-indigo-600 shadow-sm border border-slate-100">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </header>

            <div className="bg-white rounded-[3rem] p-12 md:p-16 border border-slate-100 shadow-sm space-y-12">
              <section className="space-y-8">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Portfolio Photos (Max 5)</h3>
                  <span className="text-xs font-black text-indigo-600">{newVendor.images?.length || 0} / 5</span>
                </div>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-6">
                  {(newVendor.images || []).map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-3xl overflow-hidden border border-slate-100 shadow-sm group">
                      <img src={img} className="w-full h-full object-cover" alt="" />
                      <button 
                        onClick={() => setNewVendor(prev => ({ ...prev, images: prev.images?.filter((_, idx) => idx !== i) }))} 
                        className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  ))}
                  {(newVendor.images?.length || 0) < 5 && (
                    <button 
                      onClick={() => vendorFileInputRef.current?.click()} 
                      className="aspect-square rounded-3xl border-3 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-300 hover:text-indigo-600 transition-all group"
                    >
                      <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                      <span className="text-[10px] font-black uppercase tracking-widest">Upload</span>
                    </button>
                  )}
                </div>
                <input ref={vendorFileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleMediaUpload(e, 'vendor-image')} />
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Vendor Name</label>
                  <input type="text" value={newVendor.name} onChange={e => setNewVendor({ ...newVendor, name: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" placeholder="E.g. Lagos Lux Photography" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Service Category</label>
                  <select 
                    value={newVendor.category} 
                    onChange={e => setNewVendor({ ...newVendor, category: e.target.value as VendorCategory })} 
                    className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold appearance-none transition-all cursor-pointer"
                  >
                    {Object.values(VendorCategory).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Location</label>
                  <input type="text" value={newVendor.location} onChange={e => setNewVendor({ ...newVendor, location: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" placeholder="E.g. Victoria Island, Lagos" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Starting Price (₦)</label>
                  <input type="number" value={newVendor.startingPrice} onChange={e => setNewVendor({ ...newVendor, startingPrice: Number(e.target.value) })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Description</label>
                <textarea rows={5} value={newVendor.description} onChange={e => setNewVendor({ ...newVendor, description: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold resize-none transition-all" placeholder="Tell clients about your expertise, equipment, and portfolio..." />
              </div>

              <button 
                onClick={handleAddVendor} 
                className="w-full py-7 bg-indigo-600 text-white rounded-[2rem] font-black text-xl shadow-[0_20px_50px_rgba(79,70,229,0.4)] hover:bg-indigo-700 active:scale-[0.98] transition-all"
              >
                Join Marketplace
              </button>
            </div>
          </div>
        )}

        {activeTab === 'add-venue' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 max-w-4xl mx-auto pb-20">
            <header className="flex items-center justify-between">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Create New Venue</h2>
                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Publish your space to the global marketplace</p>
              </div>
              <button onClick={() => setActiveTab('venues')} className="w-10 h-10 flex items-center justify-center bg-white rounded-full text-slate-400 hover:text-indigo-600 shadow-sm border border-slate-100">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </header>

            <div className="bg-white rounded-[3rem] p-12 md:p-16 border border-slate-100 shadow-sm space-y-12">
              <section className="space-y-8">
                <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">Media Gallery (Max 5 Photos & 1 Video)</h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
                  {(newVenue.images || []).map((img, i) => (
                    <div key={i} className="relative aspect-square rounded-3xl overflow-hidden border border-slate-100 shadow-sm group">
                      <img src={img} className="w-full h-full object-cover" alt="" />
                      <button onClick={() => setNewVenue(prev => ({ ...prev, images: prev.images?.filter((_, idx) => idx !== i) }))} className="absolute top-2 right-2 bg-black/50 text-white rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>
                  ))}
                  {(newVenue.images?.length || 0) < 5 && (
                    <button onClick={() => fileInputRef.current?.click()} className="aspect-square rounded-3xl border-3 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-300 hover:text-indigo-600 transition-all group">
                      <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                      <span className="text-[10px] font-black uppercase tracking-widest">Photo</span>
                    </button>
                  )}
                  {!newVenue.video ? (
                    <button onClick={() => videoInputRef.current?.click()} className="aspect-square rounded-3xl border-3 border-dashed border-slate-200 flex flex-col items-center justify-center gap-2 hover:border-indigo-400 hover:bg-indigo-50 text-slate-300 hover:text-indigo-600 transition-all group">
                      <svg className="w-8 h-8 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                      <span className="text-[10px] font-black uppercase tracking-widest">Video</span>
                    </button>
                  ) : (
                    <div className="relative aspect-square rounded-3xl overflow-hidden border border-slate-100 bg-black flex items-center justify-center">
                       <span className="text-white text-[10px] font-black uppercase tracking-tighter">Video Added</span>
                       <button onClick={() => setNewVenue(prev => ({ ...prev, video: undefined }))} className="absolute top-2 right-2 bg-white/20 text-white rounded-full p-1.5"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" /></svg></button>
                    </div>
                  )}
                </div>
                <input ref={fileInputRef} type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleMediaUpload(e, 'image')} />
                <input ref={videoInputRef} type="file" accept="video/*" className="hidden" onChange={(e) => handleMediaUpload(e, 'video')} />
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Venue Name</label>
                  <input type="text" value={newVenue.name} onChange={e => setNewVenue({ ...newVenue, name: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" placeholder="E.g. Crystal Ballroom" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Location</label>
                  <input type="text" value={newVenue.location} onChange={e => setNewVenue({ ...newVenue, location: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" placeholder="E.g. Victoria Island, Lagos" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Price Per Hour (₦)</label>
                  <input type="number" value={newVenue.pricePerHour} onChange={e => setNewVenue({ ...newVenue, pricePerHour: Number(e.target.value) })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Price Per Half Day (₦)</label>
                  <input type="number" value={newVenue.pricePerHalfDay} onChange={e => setNewVenue({ ...newVenue, pricePerHalfDay: Number(e.target.value) })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" />
                </div>
                <div>
                  <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Full Day (₦)</label>
                  <input type="number" value={newVenue.pricePerFullDay} onChange={e => setNewVenue({ ...newVenue, pricePerFullDay: Number(e.target.value) })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Description</label>
                <textarea rows={5} value={newVenue.description} onChange={e => setNewVenue({ ...newVenue, description: e.target.value })} className="w-full px-8 py-6 bg-slate-50 border-none rounded-[1.5rem] outline-none focus:ring-4 focus:ring-indigo-100 font-bold resize-none transition-all" placeholder="Tell guests about your space, amenities, and policies..." />
              </div>

              <button 
                onClick={handleAddVenue} 
                className="w-full py-7 bg-indigo-600 text-white rounded-[2rem] font-black text-xl shadow-[0_20px_50px_rgba(79,70,229,0.4)] hover:bg-indigo-700 active:scale-[0.98] transition-all"
              >
                Publish Listing
              </button>
            </div>
          </div>
        )}

        {/* CALENDAR VIEW: WITH BOOKING TIMES */}
        {activeTab === 'calendar' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500 h-full flex flex-col">
            <header className="flex justify-between items-end">
              <div>
                <h2 className="text-5xl font-black text-slate-900 tracking-tight">Booking Schedule</h2>
                <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">{currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
              </div>
              <div className="flex gap-4">
                 <button className="p-5 bg-white border border-slate-100 rounded-[1.5rem] text-slate-400 hover:text-indigo-600 shadow-sm transition-all hover:scale-105 active:scale-95"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg></button>
                 <button className="p-5 bg-white border border-slate-100 rounded-[1.5rem] text-slate-400 hover:text-indigo-600 shadow-sm transition-all hover:scale-105 active:scale-95"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg></button>
              </div>
            </header>
            <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm flex-grow flex flex-col mb-20">
              <div className="grid grid-cols-7 bg-slate-50/50 border-b border-slate-100">
                {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map(day => (
                  <div key={day} className="py-8 text-center text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{day}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 flex-grow divide-x divide-y divide-slate-50">
                {calendarDays.map((date, idx) => {
                  const dateStr = date.toLocaleDateString();
                  const dailyBookings = bookings.filter(b => b.schedules.some(s => s.date === dateStr));
                  const isCurrentMonth = date.getMonth() === currentMonth.getMonth();
                  const isToday = date.toDateString() === new Date().toDateString();

                  return (
                    <div key={idx} className={`min-h-[180px] p-6 flex flex-col gap-4 transition-colors ${isCurrentMonth ? 'bg-white' : 'bg-slate-50/20 opacity-30'}`}>
                      <span className={`text-base font-black w-10 h-10 flex items-center justify-center rounded-[1rem] transition-all ${isToday ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-200 scale-110' : 'text-slate-400'}`}>
                        {date.getDate()}
                      </span>
                      <div className="space-y-2 overflow-y-auto custom-scrollbar pr-1 max-h-[120px]">
                        {dailyBookings.map(b => {
                          const sched = b.schedules.find(s => s.date === dateStr);
                          const venueName = halls.find(h => h.id === b.hallId)?.name || 'Service Booking';
                          return (
                            <div key={b.id} className="text-[10px] font-black bg-indigo-50 text-indigo-700 p-3 rounded-2xl border border-indigo-100 shadow-sm animate-in fade-in zoom-in-95">
                              <div className="truncate mb-1">{venueName}</div>
                              <div className="text-[9px] opacity-70 flex items-center gap-2">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {sched ? `${formatTime12h(sched.startTime)} - ${formatTime12h(sched.endTime)}` : 'All Day'}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inbox' && (
          <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
             <header>
               <h2 className="text-5xl font-black text-slate-900 tracking-tight">Bookings Inbox</h2>
               <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Manage your reservations and inquiries</p>
             </header>
             <div className="bg-white rounded-[3rem] border border-slate-100 overflow-hidden shadow-sm mb-20">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
                      <th className="px-10 py-7">Order</th>
                      <th className="px-10 py-7">Item</th>
                      <th className="px-10 py-7">Time</th>
                      <th className="px-10 py-7">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {bookings.map(b => (
                      <tr key={b.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-10 py-8 font-bold text-slate-400 text-sm">#{b.id.toUpperCase()}</td>
                        <td className="px-10 py-8">
                          <p className="font-black text-slate-900 text-lg">{halls.find(h => h.id === b.hallId)?.name || 'Service Booking'}</p>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">Client ID: {b.userId}</p>
                        </td>
                        <td className="px-10 py-8">
                           <p className="text-sm font-black text-slate-700">{b.schedules[0].date}</p>
                           <p className="text-[11px] font-black text-indigo-500 mt-1 uppercase tracking-widest">
                             {formatTime12h(b.schedules[0].startTime)} - {formatTime12h(b.schedules[0].endTime)}
                           </p>
                        </td>
                        <td className="px-10 py-8"><span className="px-4 py-1.5 bg-green-50 text-green-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">{b.status}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
