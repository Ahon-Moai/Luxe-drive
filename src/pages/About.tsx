import React from 'react';
import { motion } from 'motion/react';
import { Shield, Award, Globe, Heart } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Hero Section */}
        <div className="max-w-4xl mx-auto text-center mb-24">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block"
          >
            Our Story
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-tight"
          >
            Redefining the Art of the <span className="italic">Journey</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-xl leading-relaxed"
          >
            Founded in 2015, LuxeDrive was born from a simple passion: to provide access to the world's most extraordinary driving experiences with unparalleled service.
          </motion.p>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-[40px] overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              alt="Luxury Car Interior"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[500px] rounded-[40px] overflow-hidden md:mt-12"
          >
            <img 
              src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&q=80&w=1000" 
              className="w-full h-full object-cover"
              alt="Luxury Car Exterior"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-32">
          {[
            { icon: Shield, title: 'Integrity', desc: 'Transparent pricing and honest service in every interaction.' },
            { icon: Award, title: 'Excellence', desc: 'Only the highest quality vehicles and concierge standards.' },
            { icon: Globe, title: 'Global Reach', desc: 'Premium service available in major cities worldwide.' },
            { icon: Heart, title: 'Passion', desc: 'A team of enthusiasts dedicated to the automotive art.' }
          ].map((value, idx) => (
            <div key={idx} className="text-center">
              <div className="w-16 h-16 bg-zinc-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <value.icon className="w-8 h-8 text-brand-accent" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4">{value.title}</h3>
              <p className="text-zinc-500 text-sm leading-relaxed">{value.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-zinc-950 rounded-[60px] p-16 md:p-24 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            <div>
              <p className="text-5xl md:text-6xl font-serif font-bold text-brand-accent mb-2">500+</p>
              <p className="text-zinc-400 uppercase tracking-widest text-xs font-bold">Premium Cars</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-serif font-bold text-brand-accent mb-2">25k</p>
              <p className="text-zinc-400 uppercase tracking-widest text-xs font-bold">Happy Clients</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-serif font-bold text-brand-accent mb-2">12</p>
              <p className="text-zinc-400 uppercase tracking-widest text-xs font-bold">Global Cities</p>
            </div>
            <div>
              <p className="text-5xl md:text-6xl font-serif font-bold text-brand-accent mb-2">100%</p>
              <p className="text-zinc-400 uppercase tracking-widest text-xs font-bold">Satisfaction</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
