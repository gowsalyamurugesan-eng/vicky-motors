import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'engine', name: 'Engine Parts', image: 'https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'brake', name: 'Brake System', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'suspension', name: 'Suspension', image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'lights', name: 'Car Lights', image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'filters', name: 'Filters', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'interior', name: 'Interior', image: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'exterior', name: 'Exterior', image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=400&h=400' },
  { id: 'performance', name: 'Performance', image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=400&h=400' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Performance Brake Pads',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Brake System',
    rating: 5,
    description: 'High-performance ceramic brake pads designed for superior stopping power and low dust.',
    specs: [
      { label: 'Material', value: 'Ceramic' },
      { label: 'Compatibility', value: 'Universal' },
      { label: 'Warranty', value: '2 Years' }
    ]
  },
  {
    id: '2',
    name: 'LED Headlight Kit',
    price: 3999,
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Car Lights',
    rating: 4,
    description: 'Ultra-bright LED headlight conversion kit with 6000K cool white light.',
    specs: [
      { label: 'Brightness', value: '12000 Lumens' },
      { label: 'Color Temp', value: '6000K' },
      { label: 'Lifespan', value: '50,000 Hours' }
    ]
  },
  {
    id: '3',
    name: 'Engine Oil Filter',
    price: 799,
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Filters',
    rating: 5,
    description: 'Premium synthetic blend oil filter for maximum engine protection.',
    specs: [
      { label: 'Type', value: 'Spin-on' },
      { label: 'Efficiency', value: '99%' },
      { label: 'Change Interval', value: '10,000 km' }
    ]
  },
  {
    id: '4',
    name: 'Sports Air Intake',
    price: 5499,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Performance',
    rating: 5,
    description: 'Cold air intake system for increased horsepower and torque.',
    specs: [
      { label: 'Material', value: 'Aluminum' },
      { label: 'Gain', value: '+10 HP' },
      { label: 'Filter Type', value: 'Washable' }
    ]
  },
  {
    id: '5',
    name: 'Racing Suspension Kit',
    price: 12999,
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Suspension',
    rating: 5,
    description: 'Adjustable coilover suspension kit for track-ready handling.',
    specs: [
      { label: 'Adjustment', value: '32-Way' },
      { label: 'Spring Rate', value: '8kg/mm' },
      { label: 'Drop', value: '1-3 inches' }
    ]
  },
  {
    id: '6',
    name: 'Carbon Fiber Spoiler',
    price: 8999,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=600&h=600',
    category: 'Exterior',
    rating: 4,
    description: 'Real carbon fiber rear wing for improved aerodynamics and style.',
    specs: [
      { label: 'Material', value: 'Carbon Fiber' },
      { label: 'Finish', value: 'Glossy' },
      { label: 'Mounting', value: 'Bolt-on' }
    ]
  }
];
