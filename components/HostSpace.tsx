
import React, { useState, useRef } from 'react';
import { EventType, Hall } from '../types';
import { Icons } from '../constants';

interface HostSpaceProps {
  onBack: () => void;
  onPublish: (newHall: Hall) => void;
}

const HostSpace: React.FC<HostSpaceProps> = ({ onBack, onPublish }) => {
  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<EventType[]>([]);
  const [pricePerHour, setPricePerHour] = useState<number>(0);
  const [pricePerHalfDay, setPricePerHalfDay] = useState<number>(0);
  const [pricePerFullDay, setPricePerFullDay] = useState<number>(0);
  const [capacity, setCapacity] = useState<number>(0);
  const [comments, setComments] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const toggleCategory = (type: EventType) => {
    setSelectedCategories(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const remainingSlots = 5 - images.length;
    const filesArray = Array.from(files).slice(0, remainingSlots) as File[];

    filesArray.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!name || !location || selectedCategories.length === 0 || images.length === 0) {
      alert("Please fill in all required fields and add at least one image.");
      return;
    }

    const newHall: Hall = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      location,
      capacity,
      pricePerHour: pricePerHour || undefined,
      pricePerHalfDay: pricePerHalfDay || undefined,
      pricePerFullDay: pricePerFullDay || undefined,
      pricePerDay: pricePerFullDay || (pricePerHour * 8), // Fallback for list display
      comments,
      rating: 5.0,
      description: comments || `A beautiful ${selectedCategories.join(', ')} venue located in ${location}.`,
      images: images,
      features: ['New Listing', 'Verified Space'],
      type: selectedCategories
    };

    onPublish(newHall);
  };

  return (
    <div className="min-h-screen bg-white md:bg-slate-50 flex flex-col animate-in fade-in slide-in-from-right duration-300">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 px-4 md:px-8 py-4 flex items-center justify-between">
        <button onClick={onBack} className="p-2 -ml-2 text-slate-400 hover:text-indigo-600">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg md:text-xl font-black text-slate-900 tracking-tight">List Your Space</h1>
        <div className="w-10"></div>
      </header>

      <main className="flex-grow max-w-2xl mx-auto w-full p-6 md:py-10">
        <div className="space-y-8">
          {/* Photos */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm md:text-base font-black uppercase tracking-widest text-slate-900">Venue Photos</h2>
              <span className="text-xs font-bold text-slate-400">{images.length} / 5</span>
            </div>
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative aspect-square rounded-xl overflow-hidden border border-slate-200">
                  <img src={img} className="w-full h-full object-cover" alt="" />
                  <button 
                    onClick={() => removeImage(i)}
                    className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
              {images.length < 5 && (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center gap-1 hover:border-indigo-400 hover:bg-indigo-50 transition-all text-slate-400"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-[10px] font-bold">Add</span>
                </button>
              )}
            </div>
            <input 
              type="file" 
              ref={fileInputRef} 
              className="hidden" 
              accept="image/*" 
              multiple 
              onChange={handleImageUpload} 
            />
          </section>

          {/* Basic Info */}
          <section className="space-y-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Venue Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Royal Banquet Hall"
                className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Full Address / Location</label>
              <input 
                type="text" 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Victoria Island, Lagos"
                className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
              />
            </div>
          </section>

          {/* Categories */}
          <section>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Categories (Select All That Apply)</label>
            <div className="flex flex-wrap gap-2">
              {Object.values(EventType).map(type => (
                <button
                  key={type}
                  onClick={() => toggleCategory(type)}
                  className={`px-4 py-2.5 rounded-full text-[11px] font-black uppercase tracking-wider transition-all border ${
                    selectedCategories.includes(type)
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-lg shadow-indigo-100'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </section>

          {/* Details & Pricing */}
          <section className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Seating Capacity</label>
                <input 
                  type="number" 
                  value={capacity || ''}
                  onChange={(e) => setCapacity(Number(e.target.value))}
                  placeholder="0"
                  className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Price Per Hour (₦)</label>
                <input 
                  type="number" 
                  value={pricePerHour || ''}
                  onChange={(e) => setPricePerHour(Number(e.target.value))}
                  placeholder="0"
                  className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Price for Half Day (₦)</label>
                <input 
                  type="number" 
                  value={pricePerHalfDay || ''}
                  onChange={(e) => setPricePerHalfDay(Number(e.target.value))}
                  placeholder="0"
                  className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Price for Full Day (₦)</label>
                <input 
                  type="number" 
                  value={pricePerFullDay || ''}
                  onChange={(e) => setPricePerFullDay(Number(e.target.value))}
                  placeholder="0"
                  className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm"
                />
              </div>
            </div>
          </section>

          {/* Comments */}
          <section>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Additional Comments / Description</label>
            <textarea 
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
              placeholder="Tell guests about your space, amenities, and policies..."
              className="w-full px-5 py-4 bg-slate-50 md:bg-white border-2 border-slate-100 rounded-2xl focus:border-indigo-400 transition-all outline-none font-bold text-sm resize-none"
            ></textarea>
          </section>

          <button 
            onClick={handleSubmit}
            className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-[0.98]"
          >
            Publish Venue
          </button>
        </div>
      </main>
    </div>
  );
};

export default HostSpace;
