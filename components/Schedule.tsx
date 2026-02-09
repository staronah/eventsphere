
import React, { useState, useMemo } from 'react';
import { Hall, DaySchedule, Booking } from '../types';

interface ScheduleProps {
  hall: Hall;
  allBookings: Booking[];
  onBack: () => void;
  onConfirm: (bookingDetails: { schedules: DaySchedule[] }) => void;
}

const formatTime12h = (time24: string) => {
  if (!time24) return '';
  const [hourStr, minuteStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12 || 12;
  return `${hour.toString().padStart(2, '0')}:${minuteStr} ${ampm}`;
};

const Schedule: React.FC<ScheduleProps> = ({ hall, allBookings, onBack, onConfirm }) => {
  const [schedules, setSchedules] = useState<DaySchedule[]>([]);

  // Filter bookings for this specific hall
  const hallBookings = useMemo(() => 
    allBookings.filter(b => b.hallId === hall.id), 
  [allBookings, hall.id]);

  // Generate 42 days (6 weeks) for a complete calendar view
  const days = useMemo(() => Array.from({ length: 42 }, (_, i) => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    const dayOfWeek = d.getDay();
    d.setDate(d.getDate() - dayOfWeek + i);
    return d;
  }), []);

  const getDayStatus = (date: Date) => {
    const dateStr = date.toLocaleDateString();
    const existing = hallBookings.find(b => b.schedules.some(s => s.date === dateStr));
    if (existing) return 'booked';
    return 'available';
  };

  const getConflicts = (dateStr: string, startTime: string, endTime: string) => {
    const dayBookings = hallBookings.flatMap(b => b.schedules.filter(s => s.date === dateStr));
    return dayBookings.filter(existing => {
      // Basic overlap logic: (StartA < EndB) and (EndA > StartB)
      return startTime < existing.endTime && endTime > existing.startTime;
    });
  };

  const toggleDate = (date: Date) => {
    const dateStr = date.toLocaleDateString();
    const exists = schedules.find(s => s.date === dateStr);
    
    if (exists) {
      setSchedules(prev => prev.filter(s => s.date !== dateStr));
    } else {
      setSchedules(prev => [
        ...prev, 
        { date: dateStr, startTime: '08:00', endTime: '22:00' }
      ].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    }
  };

  const updateDayTime = (dateStr: string, field: 'startTime' | 'endTime', value: string) => {
    setSchedules(prev => prev.map(s => 
      s.date === dateStr ? { ...s, [field]: value } : s
    ));
  };

  const isSelected = (date: Date) => {
    return schedules.some(s => s.date === date.toLocaleDateString());
  };

  const isDateInPast = (date: Date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  };

  const handleConfirm = () => {
    if (schedules.length === 0) {
      alert("Please select at least one date for your event.");
      return;
    }

    // Final check for conflicts
    for (const slot of schedules) {
      const conflicts = getConflicts(slot.date, slot.startTime, slot.endTime);
      if (conflicts.length > 0) {
        alert(`Time conflict on ${slot.date}: The space is already booked from ${formatTime12h(conflicts[0].startTime)} to ${formatTime12h(conflicts[0].endTime)}.`);
        return;
      }
    }

    onConfirm({ schedules });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col animate-in fade-in duration-300">
      <header className="sticky top-0 z-50 bg-white border-b border-slate-100 px-4 py-6 flex items-center justify-between">
        <button onClick={onBack} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-xl font-black text-[#1E293B] tracking-tight">Availability & Schedule</h1>
        <div className="w-9"></div>
      </header>

      <main className="flex-grow max-w-6xl mx-auto w-full p-4 md:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Calendar Side */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-6 md:p-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-1">Venue Availability</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-red-400"></div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Booked</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-slate-200"></div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">Available</span>
                    </div>
                  </div>
                </div>
                <div className="bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{schedules.length} Selected</span>
                </div>
              </div>
              
              <div className="grid grid-cols-7 text-center mb-6">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                  <div key={d} className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{d}</div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-y-3">
                {days.map((date, idx) => {
                  const selected = isSelected(date);
                  const status = getDayStatus(date);
                  const inPast = isDateInPast(date);
                  const isToday = new Date().toDateString() === date.toDateString();
                  const isDiffMonth = date.getMonth() !== new Date().getMonth();

                  return (
                    <button
                      key={idx}
                      disabled={inPast}
                      onClick={() => toggleDate(date)}
                      className={`aspect-square relative flex flex-col items-center justify-center text-sm font-bold transition-all ${
                        selected 
                          ? 'bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-100 scale-110 z-10' 
                          : inPast
                            ? 'opacity-20 cursor-not-allowed text-slate-300'
                            : isDiffMonth
                              ? 'text-slate-300 hover:bg-slate-50 rounded-lg'
                              : 'hover:bg-slate-50 text-slate-600 rounded-lg'
                      }`}
                    >
                      {date.getDate()}
                      {status === 'booked' && !selected && <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-red-400 rounded-full ring-2 ring-white"></div>}
                      {isToday && !selected && <div className="absolute bottom-2 w-1 h-1 bg-indigo-600 rounded-full"></div>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bg-white p-6 rounded-[1.5rem] border border-slate-100 flex items-start gap-4">
              <div className="bg-amber-50 p-3 rounded-xl text-amber-600">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-1">Partial Availability</h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">Days marked with a red dot have existing bookings. You can still book them if your times don't overlap with others.</p>
              </div>
            </div>
          </div>

          {/* Individual Times Side */}
          <div className="lg:col-span-5 flex flex-col gap-6 max-h-[85vh]">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2">Setup Your Times</h3>
            
            <div className="flex-grow overflow-y-auto space-y-4 pr-2 custom-scrollbar pb-20 md:pb-0">
              {schedules.length === 0 ? (
                <div className="bg-white rounded-[1.5rem] border border-dashed border-slate-200 p-12 text-center">
                  <div className="text-3xl mb-4 grayscale opacity-40">📅</div>
                  <p className="text-slate-400 font-bold text-sm tracking-tight">Select dates on the calendar to configure your slots.</p>
                </div>
              ) : (
                schedules.map((slot) => {
                  const conflicts = getConflicts(slot.date, slot.startTime, slot.endTime);
                  const isConflicting = conflicts.length > 0;
                  
                  return (
                    <div key={slot.date} className={`bg-white p-5 rounded-[1.5rem] border shadow-sm animate-in slide-in-from-right-4 duration-300 transition-all ${isConflicting ? 'border-red-200 bg-red-50/20' : 'border-slate-100'}`}>
                      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-50">
                        <span className="font-black text-slate-900 tracking-tight">{slot.date}</span>
                        <button onClick={() => toggleDate(new Date(slot.date))} className="text-slate-300 hover:text-red-500 transition-colors">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                        </button>
                      </div>
                      
                      {isConflicting && (
                        <div className="mb-4 bg-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-lg flex items-center gap-2">
                           <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" /></svg>
                           Occupied Slot: {formatTime12h(conflicts[0].startTime)} - {formatTime12h(conflicts[0].endTime)}
                        </div>
                      )}

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Arrival</label>
                          <input 
                            type="time" 
                            value={slot.startTime}
                            onChange={(e) => updateDayTime(slot.date, 'startTime', e.target.value)}
                            className={`w-full bg-slate-50 border-none rounded-xl p-3 text-lg font-black text-slate-800 outline-none focus:ring-2 ${isConflicting ? 'focus:ring-red-100' : 'focus:ring-indigo-100'}`}
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Departure</label>
                          <input 
                            type="time" 
                            value={slot.endTime}
                            onChange={(e) => updateDayTime(slot.date, 'endTime', e.target.value)}
                            className={`w-full bg-slate-50 border-none rounded-xl p-3 text-lg font-black text-slate-800 outline-none focus:ring-2 ${isConflicting ? 'focus:ring-red-100' : 'focus:ring-indigo-100'}`}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="mt-auto pt-4 md:sticky md:bottom-0">
              <div className="bg-[#1E1B4B] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between border border-white/5">
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-[60px]"></div>
                
                <div className="relative z-10 flex items-center justify-between mb-6">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 opacity-80 mb-1">Selected Days</p>
                    <p className="text-3xl font-black tracking-tighter">{schedules.length}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 opacity-80 mb-1">Availability</p>
                    {schedules.some(s => getConflicts(s.date, s.startTime, s.endTime).length > 0) ? (
                      <p className="text-sm font-black text-red-400">Conflicts Detected</p>
                    ) : (
                      <p className="text-sm font-black text-green-400">Slots Clear</p>
                    )}
                  </div>
                </div>
                
                <button 
                  onClick={handleConfirm}
                  disabled={schedules.length === 0 || schedules.some(s => getConflicts(s.date, s.startTime, s.endTime).length > 0)}
                  className={`relative z-10 w-full py-4 rounded-xl font-black text-base transition-all active:scale-95 shadow-xl ${
                    (schedules.length > 0 && !schedules.some(s => getConflicts(s.date, s.startTime, s.endTime).length > 0))
                      ? 'bg-white text-[#1E1B4B] hover:bg-indigo-50' 
                      : 'bg-white/5 text-white/20 cursor-not-allowed'
                  }`}
                >
                  Finalize Reservation
                </button>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Schedule;
