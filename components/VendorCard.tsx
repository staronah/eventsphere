
import React from 'react';
import { Vendor } from '../types';
import { Icons } from '../constants';

interface VendorCardProps {
  vendor: Vendor;
  onSelect: (vendor: Vendor) => void;
}

const formatCurrencyShort = (amount: number) => {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0,
  }).format(amount);
};

const VendorCard: React.FC<VendorCardProps> = ({ vendor, onSelect }) => {
  return (
    <div 
      className="group bg-white rounded-xl md:rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer flex flex-col h-full"
      onClick={() => onSelect(vendor)}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={vendor.images[0]} 
          alt={vendor.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-1.5 left-1.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-full text-[7px] md:text-[10px] font-black text-indigo-600 uppercase tracking-wider shadow-sm">
          {vendor.category.split(' ')[0]}
        </div>
        <div className="absolute top-1.5 right-1.5 bg-white/95 backdrop-blur-sm px-1.5 py-0.5 rounded-full flex items-center gap-0.5 shadow-sm">
          <Icons.Star />
          <span className="text-[9px] md:text-[10px] font-bold text-slate-800">{vendor.rating}</span>
        </div>
      </div>
      
      <div className="p-2 md:p-4 flex flex-col flex-grow">
        <div className="flex flex-col mb-1">
          <h3 className="text-[11px] md:text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1 mb-0.5">
            {vendor.name}
          </h3>
          <div className="flex items-baseline gap-0.5">
            <span className="text-[8px] md:text-[10px] font-medium text-slate-400 mr-0.5">from</span>
            <span className="text-[12px] md:text-lg font-black text-slate-900 leading-none">
              {formatCurrencyShort(vendor.startingPrice)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-0.5 text-slate-400 mb-2">
          <div className="shrink-0 scale-[0.6] md:scale-100 -ml-0.5 md:ml-0"><Icons.MapPin /></div>
          <span className="text-[9px] md:text-xs truncate font-medium">{vendor.location.split(',')[0]}</span>
        </div>

        <div className="mt-auto pt-1 border-t border-slate-50">
          <div className="flex flex-wrap gap-1">
            {vendor.features.slice(0, 1).map((feat, i) => (
              <span key={i} className="text-[8px] font-bold text-indigo-500 uppercase tracking-tighter">
                {feat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorCard;
