
export enum EventType {
  WEDDING = 'Wedding',
  CORPORATE = 'Corporate',
  PARTY = 'Party',
  CONCERT = 'Concert',
  EXHIBITION = 'Exhibition',
  MEETING = 'Meeting'
}

export enum VendorCategory {
  PHOTOGRAPHY = 'Photography',
  VIDEOGRAPHY = 'Videography',
  CATERING = 'Food & Catering',
  SNACKS = 'Small Chops & Snacks',
  USHERS = 'Ushers',
  CLEANERS = 'Cleaners & Logistics',
  SECURITY = 'Security',
  DECOR = 'Decor & Lighting'
}

export interface DaySchedule {
  date: string;
  startTime: string;
  endTime: string;
}

export interface Hall {
  id: string;
  name: string;
  location: string;
  capacity: number;
  pricePerDay: number; 
  pricePerHour?: number;
  pricePerHalfDay?: number;
  pricePerFullDay?: number;
  comments?: string;
  rating: number;
  description: string;
  images: string[];
  video?: string; // Base64 or Blob URL for the venue video
  features: string[];
  type: EventType | EventType[];
}

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  location: string;
  startingPrice: number;
  rating: number;
  description: string;
  images: string[];
  features: string[];
}

export interface Booking {
  id: string;
  hallId?: string;
  vendorId?: string;
  userId: string;
  schedules: DaySchedule[]; // Each day has its own timing
  status: 'pending' | 'confirmed' | 'cancelled';
}

// Added ChatMessage interface to support AI Concierge functionality
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
