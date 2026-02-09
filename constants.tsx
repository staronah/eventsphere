
import React from 'react';
import { Hall, EventType, Vendor, VendorCategory } from './types';

export const MOCK_HALLS: Hall[] = [
  {
    id: 'h1',
    name: 'The Civic Centre Ballroom',
    location: 'Victoria Island, Lagos',
    capacity: 1000,
    pricePerDay: 2500000,
    pricePerHour: 250000,
    pricePerHalfDay: 1500000,
    pricePerFullDay: 2500000,
    rating: 4.9,
    description: 'A masterpiece of architectural design located on the waterfront. Perfect for high-profile Nigerian weddings, galas, and corporate dinners.',
    images: ['https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'],
    features: ['Waterfront View', 'VVIP Lounge', 'Full Industrial Kitchen', 'Standard Security'],
    type: EventType.WEDDING
  },
  {
    id: 'h2',
    name: 'Transcorp Hilton Congress Hall',
    location: 'Maitama, Abuja',
    capacity: 1200,
    pricePerDay: 3500000,
    pricePerHour: 350000,
    pricePerHalfDay: 2100000,
    pricePerFullDay: 3500000,
    rating: 5.0,
    description: 'The pinnacle of event spaces in the capital city. Hosted several international summits and state banquets.',
    images: ['https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'],
    features: ['High-Security Zone', 'State-of-the-Art PA', 'Ample Parking', 'Executive Catering'],
    type: EventType.CORPORATE
  },
  {
    id: 'h3',
    name: 'The Landmark Centre',
    location: 'Ikeja, Lagos',
    capacity: 2500,
    pricePerDay: 4500000,
    pricePerHour: 450000,
    pricePerHalfDay: 2800000,
    pricePerFullDay: 4500000,
    rating: 4.8,
    description: 'A versatile event space right in the heart of the city. Ideal for massive exhibitions, concerts, and legendary Owambes.',
    images: ['https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80'],
    features: ['Massive Floor Space', 'Easy Access', 'Exhibition Ready', '24/7 Power'],
    type: EventType.EXHIBITION
  }
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'Lagos Lux Photography',
    category: VendorCategory.PHOTOGRAPHY,
    location: 'Victoria Island, Lagos',
    startingPrice: 150000,
    rating: 4.9,
    description: 'Specializing in cinematic wedding photography and high-fashion event coverage. We capture the soul of the Owambe.',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'],
    features: ['4K Resolution', 'Drone Shots', 'Next-Day Delivery', 'Photo Album Included']
  },
  {
    id: 'v2',
    name: 'Jollof Master Catering',
    category: VendorCategory.CATERING,
    location: 'Victoria Island, Lagos',
    startingPrice: 3500,
    rating: 5.0,
    description: 'The undisputed king of Party Jollof and Fried Rice. We provide premium buffet services for events of any size.',
    images: ['https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=800&q=80'],
    features: ['Smoky Jollof', 'International Menu', 'Staffed Buffet', 'On-site Grilling']
  },
  {
    id: 'v3',
    name: 'Capital Security & Ushers',
    category: VendorCategory.USHERS,
    location: 'Maitama, Abuja',
    startingPrice: 50000,
    rating: 4.7,
    description: 'Professional ushers and bouncers for top-tier security and guest management. Elegant presence, firm protection.',
    images: ['https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80'],
    features: ['Uniformed Staff', 'Bilingual', 'Crowd Control', 'VIP Protocol']
  },
  {
    id: 'v4',
    name: 'Small Chops Central',
    category: VendorCategory.SNACKS,
    location: 'Ikeja, Lagos',
    startingPrice: 1500,
    rating: 4.8,
    description: 'Samosas, spring rolls, puff-puff, and mosa. We are the ultimate small chops plug for your event.',
    images: ['https://images.unsplash.com/photo-1601050690597-df056fb1779a?auto=format&fit=crop&w=800&q=80'],
    features: ['Hot & Fresh', 'Custom Platters', 'Fast Delivery']
  }
];

export const Icons = {
  Search: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  Calendar: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  MapPin: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  ),
  Package: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  // Added Bot icon to support AI Concierge component
  Bot: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
    </svg>
  )
};
