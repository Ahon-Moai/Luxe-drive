import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { CARS } from '../constants';
import { CarCard } from '../components/CarCard';

export const Fleet = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Luxury', 'Sport', 'SUV', 'Electric'];

  const filteredCars = filter === 'All' 
    ? CARS 
    : CARS.filter(car => car.type === filter);

  return (
    <div className="pt-32 pb-24 min-h-screen bg-zinc-50">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <h1 className="font-serif text-5xl font-bold mb-6">Our Fleet</h1>
          <p className="text-zinc-500 max-w-2xl">
            Explore our curated selection of high-performance vehicles. Every car in our fleet is meticulously maintained and ready for your next journey.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 bg-white p-4 rounded-3xl border border-zinc-100 shadow-sm">
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all whitespace-nowrap ${
                  filter === cat 
                    ? 'bg-brand-primary text-white shadow-lg shadow-zinc-200' 
                    : 'bg-zinc-50 text-zinc-600 hover:bg-zinc-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input 
                type="text" 
                placeholder="Search model or brand..." 
                className="w-full bg-zinc-50 border-none rounded-2xl pl-12 pr-4 py-3 text-sm focus:ring-2 focus:ring-brand-accent transition-all"
              />
            </div>
            <button className="p-3 bg-zinc-50 rounded-2xl hover:bg-zinc-100 transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-zinc-600" />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
        
        {filteredCars.length === 0 && (
          <div className="text-center py-24">
            <p className="text-zinc-400 text-lg">No vehicles found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};
