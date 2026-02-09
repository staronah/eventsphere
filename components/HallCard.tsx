
import React from 'react';
import { Hall } from '../types';
import { Icons } from '../constants';

interface HallCardProps {
  hall: Hall;
  onSelect: (hall: Hall) => void;
}

const formatCurrencyShort = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
};

const HallCard: React.FC<HallCardProps> = ({ hall, onSelect }) => {
  return (
    <div 
      className="group bg-white rounded-xl md:rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={() => onSelect(hall)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={hall.images[0]} 
          alt={hall.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-1.5 left-1.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-full text-[7px] md:text-[10px] font-black text-indigo-600 uppercase tracking-wider shadow-sm">
          {hall.type}
        </div>
        <div className="absolute top-1.5 right-1.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
          <Icons.Star />
          <span className="text-[9px] md:text-[10px] font-bold text-slate-800">{hall.rating}</span>
        </div>
      </div>
      
      <div className="p-2 md:p-4 flex flex-col flex-grow">
        <div className="flex flex-col mb-1">
          <h3 className="text-[11px] md:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-0.5">
            {hall.name}
          </h3>
          <div className="flex items-baseline gap-0.5">
            <span className="text-[12px] md:text-lg font-black text-slate-900 leading-none">
              {formatCurrencyShort(hall.pricePerDay)}
            </span>
            <span className="text-[8px] md:text-[10px] font-medium text-slate-400">/day</span>
          </div>
        </div>
        
        <div className="flex items-center gap-0.5 text-slate-400 mb-2">
          <div className="shrink-0 scale-[0.6] md:scale-100 -ml-0.5 md:ml-0"><Icons.MapPin /></div>
          <span className="text-[9px] md:text-xs truncate font-medium">{hall.location.split(',')[0]}</span>
        </div>

        <div className="mt-auto pt-1 border-t border-slate-50">
          <div className="flex items-center gap-1">
            <div className="shrink-0 scale-[0.6] md:scale-90 text-slate-400"><Icons.Users /></div>
            <span className="text-[9px] md:text-xs font-bold text-slate-500">{hall.capacity} guests</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HallCard;
