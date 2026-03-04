import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">Get in Touch</span>
              <h1 className="font-serif text-5xl md:text-6xl font-bold mb-8 leading-tight">
                Let's Start Your <span className="italic">Journey</span>
              </h1>
              <p className="text-zinc-500 text-lg mb-12 leading-relaxed">
                Have questions about our fleet or services? Our concierge team is available 24/7 to assist you with your booking.
              </p>
              
              <div className="space-y-8">
                {[
                  { icon: Phone, label: 'Call Us', value: '+1 (800) LUXE-DRIVE' },
                  { icon: Mail, label: 'Email Us', value: 'concierge@luxedrive.com' },
                  { icon: MapPin, label: 'Visit Us', value: '123 Luxury Way, Beverly Hills, CA 90210' },
                  { icon: Clock, label: 'Availability', value: '24/7 Concierge Support' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-6">
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-zinc-100">
                      <item.icon className="w-5 h-5 text-brand-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-1">{item.label}</p>
                      <p className="text-lg font-semibold text-zinc-900">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 md:p-12 rounded-[40px] shadow-xl shadow-zinc-200/50 border border-zinc-100"
            >
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe"
                      className="w-full bg-zinc-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-zinc-700">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com"
                      className="w-full bg-zinc-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent transition-all"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Interested In</label>
                  <select className="w-full bg-zinc-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent transition-all appearance-none">
                    <option>General Inquiry</option>
                    <option>Fleet Availability</option>
                    <option>Corporate Rentals</option>
                    <option>Special Events</option>
                  </select>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-zinc-700">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="How can we help you?"
                    className="w-full bg-zinc-50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-accent transition-all resize-none"
                  ></textarea>
                </div>
                
                <button className="w-full bg-brand-primary text-white py-5 rounded-2xl font-bold text-lg hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group">
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
