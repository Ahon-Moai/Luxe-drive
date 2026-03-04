import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Users, Gauge, Zap, ArrowRight } from 'lucide-react';
import { CarType } from '../constants';

interface CarCardProps {
  car: CarType;
}

export const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-3xl overflow-hidden border border-zinc-100 hover:shadow-2xl hover:shadow-zinc-200/50 transition-all duration-500"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-sm text-zinc-900 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            {car.type}
          </span>
        </div>
      </div>
      
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-zinc-500 text-sm font-medium mb-1">{car.brand}</p>
            <h3 className="font-serif text-2xl font-bold text-zinc-900">{car.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-zinc-400 text-xs font-medium uppercase tracking-tighter">Daily Rate</p>
            <p className="text-2xl font-bold text-brand-accent">${car.price}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 py-6 border-y border-zinc-50 mb-6">
          <div className="flex flex-col items-center gap-1">
            <Gauge className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-medium text-zinc-600">{car.specs.hp} HP</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Zap className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-medium text-zinc-600">{car.specs.speed}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Users className="w-4 h-4 text-zinc-400" />
            <span className="text-xs font-medium text-zinc-600">{car.specs.seats} Seats</span>
          </div>
        </div>
        
        <Link
          to={`/fleet/${car.id}`}
          className="w-full bg-zinc-50 group-hover:bg-brand-primary group-hover:text-white flex items-center justify-center gap-2 py-4 rounded-2xl font-semibold transition-all duration-300"
        >
          View Details
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};
