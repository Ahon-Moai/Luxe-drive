import { Car, Shield, Zap, Clock, MapPin, Star, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

export interface CarType {
  id: string;
  name: string;
  brand: string;
  type: 'Luxury' | 'Sport' | 'SUV' | 'Electric';
  price: number;
  image: string;
  specs: {
    hp: number;
    speed: string;
    seats: number;
    transmission: string;
  };
  description: string;
}

export const CARS: CarType[] = [
  {
    id: '1',
    name: '911 Carrera S',
    brand: 'Porsche',
    type: 'Sport',
    price: 450,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 443, speed: '3.5s', seats: 4, transmission: 'PDK' },
    description: 'The definitive sports car. Experience the precision and performance of the legendary 911.'
  },
  {
    id: '2',
    name: 'G-Class G63',
    brand: 'Mercedes-Benz',
    type: 'SUV',
    price: 650,
    image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 577, speed: '4.5s', seats: 5, transmission: 'Automatic' },
    description: 'Iconic design meets unparalleled off-road capability and luxury.'
  },
  {
    id: '3',
    name: 'Ghost',
    brand: 'Rolls-Royce',
    type: 'Luxury',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1631214524020-5e18417f0714?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 563, speed: '4.8s', seats: 5, transmission: 'Automatic' },
    description: 'The pinnacle of automotive luxury. Silent, powerful, and impeccably crafted.'
  },
  {
    id: '4',
    name: 'Model S Plaid',
    brand: 'Tesla',
    type: 'Electric',
    price: 350,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 1020, speed: '1.99s', seats: 5, transmission: 'Single Speed' },
    description: 'Beyond ludicrous. Experience the fastest accelerating car in production.'
  },
  {
    id: '5',
    name: 'Huracán Evo',
    brand: 'Lamborghini',
    type: 'Sport',
    price: 950,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 631, speed: '2.9s', seats: 2, transmission: 'LDF' },
    description: 'Pure adrenaline. A V10 masterpiece that commands attention on every road.'
  },
  {
    id: '6',
    name: 'Range Rover Autobiography',
    brand: 'Land Rover',
    type: 'SUV',
    price: 400,
    image: 'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?auto=format&fit=crop&q=80&w=1000',
    specs: { hp: 523, speed: '4.4s', seats: 5, transmission: 'Automatic' },
    description: 'The original luxury SUV. Refined, capable, and sophisticated.'
  }
];

export const FEATURES = [
  { icon: Shield, title: 'Secure Booking', desc: 'Fully insured and secure payment processing.' },
  { icon: Zap, title: 'Instant Confirmation', desc: 'Get your keys and hit the road in minutes.' },
  { icon: Clock, title: '24/7 Support', desc: 'Our concierge team is always here to help.' },
  { icon: MapPin, title: 'Flexible Delivery', desc: 'We deliver to your hotel, airport, or home.' }
];
