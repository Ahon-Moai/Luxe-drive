import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Gauge, Zap, Users, Shield, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { CARS } from '../constants';

export const CarDetails = () => {
  const { id } = useParams();
  const car = CARS.find(c => c.id === id);

  if (!car) {
    return (
      <div className="pt-32 pb-24 text-center">
        <h2 className="text-2xl font-bold">Car not found</h2>
        <Link to="/fleet" className="text-brand-accent hover:underline mt-4 inline-block">Back to Fleet</Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        <Link to="/fleet" className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 transition-colors mb-12 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Fleet
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div className="rounded-[40px] overflow-hidden aspect-[4/3] shadow-2xl shadow-zinc-200">
              <img 
                src={car.image} 
                alt={car.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="rounded-2xl overflow-hidden aspect-square bg-zinc-100">
                  <img 
                    src={`${car.image}&sig=${i}`} 
                    alt={`${car.name} detail ${i}`} 
                    className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-8">
              <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-2 block">{car.brand}</span>
              <h1 className="font-serif text-5xl md:text-6xl font-bold text-zinc-900 mb-4">{car.name}</h1>
              <div className="flex items-center gap-4">
                <p className="text-3xl font-bold text-zinc-900">${car.price}</p>
                <span className="text-zinc-400 font-medium">/ per day</span>
              </div>
            </div>

            <p className="text-zinc-500 text-lg leading-relaxed mb-10">
              {car.description}
            </p>

            <div className="grid grid-cols-2 gap-6 mb-10">
              {[
                { icon: Gauge, label: 'Power', value: `${car.specs.hp} HP` },
                { icon: Zap, label: '0-60 mph', value: car.specs.speed },
                { icon: Users, label: 'Capacity', value: `${car.specs.seats} Seats` },
                { icon: Shield, label: 'Transmission', value: car.specs.transmission }
              ].map((spec, idx) => (
                <div key={idx} className="flex items-center gap-4 p-4 bg-zinc-50 rounded-2xl border border-zinc-100">
                  <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
                    <spec.icon className="w-5 h-5 text-brand-accent" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{spec.label}</p>
                    <p className="font-bold text-zinc-900">{spec.value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-10">
              <h3 className="font-bold text-zinc-900 mb-4">Included with your rental:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {['Full Insurance Coverage', '24/7 Roadside Assistance', 'GPS Navigation', 'Premium Sound System', 'Unlimited Miles', 'Free Delivery (10mi)'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-zinc-600 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-zinc-950 p-8 rounded-[32px] text-white">
              <h3 className="text-xl font-bold mb-6">Book this Vehicle</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Pickup Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input type="date" className="w-full bg-zinc-900 border-zinc-800 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-brand-accent" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Return Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input type="date" className="w-full bg-zinc-900 border-zinc-800 rounded-xl pl-12 pr-4 py-3 text-sm focus:ring-1 focus:ring-brand-accent" />
                  </div>
                </div>
              </div>
              <button className="w-full bg-brand-accent text-white py-4 rounded-xl font-bold hover:bg-orange-600 transition-all">
                Check Availability
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
