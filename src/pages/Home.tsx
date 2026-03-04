import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Play, Calendar, MapPin, ChevronRight, Star, Smartphone, Download, Plus, Minus, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CARS, FEATURES } from '../constants';
import { CarCard } from '../components/CarCard';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-zinc-100 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left group"
      >
        <span className="font-serif text-xl font-bold text-zinc-900 group-hover:text-brand-accent transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full bg-zinc-50 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-180 bg-brand-accent text-white' : ''}`}>
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-zinc-500 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block bg-brand-accent/20 text-brand-accent px-4 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
              Premium Car Rental
            </span>
            <h1 className="font-serif text-6xl md:text-8xl text-white font-bold leading-[1.1] mb-8 text-balance">
              Drive the <span className="italic text-brand-accent">Extraordinary</span>
            </h1>
            <p className="text-zinc-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
              Experience the world's most prestigious vehicles. From iconic sports cars to luxury sedans, your journey deserves the best.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/fleet" 
                className="bg-brand-accent text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-orange-600 transition-all flex items-center justify-center gap-2 group"
              >
                Explore Fleet
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-full font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-current" />
                Watch Experience
              </button>
            </div>
          </motion.div>
        </div>
        
        {/* Booking Widget */}
        <div className="absolute bottom-10 left-0 right-0 px-6 hidden lg:block">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="max-w-5xl mx-auto glass-card rounded-3xl p-8 grid grid-cols-4 gap-8"
          >
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <MapPin className="w-3 h-3" /> Pickup Location
              </label>
              <select className="w-full bg-transparent font-semibold focus:outline-none">
                <option>Los Angeles, CA</option>
                <option>Miami, FL</option>
                <option>New York, NY</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="w-3 h-3" /> Pickup Date
              </label>
              <input type="date" className="w-full bg-transparent font-semibold focus:outline-none" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <Calendar className="w-3 h-3" /> Return Date
              </label>
              <input type="date" className="w-full bg-transparent font-semibold focus:outline-none" />
            </div>
            <button className="bg-brand-primary text-white rounded-2xl font-bold hover:bg-zinc-800 transition-colors">
              Find Your Car
            </button>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {FEATURES.map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-accent group-hover:text-white transition-all duration-300">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Marquee */}
      <section className="py-12 border-y border-zinc-100 bg-white overflow-hidden">
        <div className="flex whitespace-nowrap">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex gap-24 items-center pr-24"
          >
            {['PORSCHE', 'FERRARI', 'LAMBORGHINI', 'ROLLS ROYCE', 'BENTLEY', 'TESLA', 'MERCEDES', 'BMW', 'AUDI'].map((brand, i) => (
              <span key={i} className="text-4xl font-serif font-black text-zinc-100 tracking-tighter hover:text-brand-accent transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </motion.div>
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            className="flex gap-24 items-center pr-24"
          >
            {['PORSCHE', 'FERRARI', 'LAMBORGHINI', 'ROLLS ROYCE', 'BENTLEY', 'TESLA', 'MERCEDES', 'BMW', 'AUDI'].map((brand, i) => (
              <span key={i + 10} className="text-4xl font-serif font-black text-zinc-100 tracking-tighter hover:text-brand-accent transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Fleet */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">Our Collection</span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">
                Featured Vehicles from Our <span className="italic">Premium Fleet</span>
              </h2>
            </div>
            <Link to="/fleet" className="flex items-center gap-2 text-zinc-900 font-bold hover:text-brand-accent transition-colors group">
              View All Fleet
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CARS.slice(0, 3).map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers (Bento Grid) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold mb-4">Exclusive Member Offers</h2>
            <p className="text-zinc-500">Unlock premium benefits and seasonal discounts.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-6 h-auto md:h-[600px]">
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 md:row-span-2 bg-zinc-900 rounded-[40px] p-10 relative overflow-hidden group"
            >
              <img 
                src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1000" 
                className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-110 transition-transform duration-700"
                alt="Offer 1"
                referrerPolicy="no-referrer"
              />
              <div className="relative z-10 h-full flex flex-col justify-end">
                <span className="bg-brand-accent text-white px-4 py-1 rounded-full text-xs font-bold w-fit mb-4">Limited Time</span>
                <h3 className="text-4xl font-serif font-bold text-white mb-4">Weekend Getaway Special</h3>
                <p className="text-zinc-300 mb-6 max-w-sm">Enjoy 20% off on all luxury SUVs for bookings over 3 days this weekend.</p>
                <button className="bg-white text-zinc-900 px-8 py-3 rounded-full font-bold w-fit hover:bg-brand-accent hover:text-white transition-colors">Claim Offer</button>
              </div>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="md:col-span-2 bg-brand-accent rounded-[40px] p-10 relative overflow-hidden group"
            >
              <div className="relative z-10 h-full flex flex-col justify-center">
                <h3 className="text-3xl font-serif font-bold text-white mb-2">First Ride Discount</h3>
                <p className="text-white/80 mb-4">Get $50 off your first rental with code <span className="font-mono font-bold">LUXE50</span></p>
                <button className="bg-zinc-900 text-white px-6 py-2 rounded-full font-bold w-fit text-sm">Apply Now</button>
              </div>
              <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-zinc-100 rounded-[40px] p-8 flex flex-col justify-center items-center text-center"
            >
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center mb-4 shadow-sm">
                <Star className="w-6 h-6 text-brand-accent fill-brand-accent" />
              </div>
              <h4 className="font-bold text-lg mb-1">Loyalty Rewards</h4>
              <p className="text-zinc-500 text-sm">Earn points for every mile driven.</p>
            </motion.div>
            
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="bg-zinc-950 rounded-[40px] p-8 flex flex-col justify-center items-center text-center text-white"
            >
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-brand-accent" />
              </div>
              <h4 className="font-bold text-lg mb-1">App Exclusive</h4>
              <p className="text-zinc-400 text-sm">Extra 5% off via mobile app.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it Works / Experience */}
      <section className="py-24 bg-zinc-950 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&q=80&w=1000" 
            className="w-full h-full object-cover"
            alt="Decorative"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl md:text-6xl font-bold mb-12 leading-tight">
              The LuxeDrive <span className="italic text-brand-accent">Experience</span>
            </h2>
            
            <div className="space-y-12">
              {[
                { step: '01', title: 'Select Your Vehicle', desc: 'Browse our curated collection of high-performance and luxury cars.' },
                { step: '02', title: 'Choose Your Terms', desc: 'Select your dates and optional concierge services for a tailored experience.' },
                { step: '03', title: 'Drive Away', desc: 'Enjoy seamless delivery or pickup and experience the thrill of the road.' }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="flex gap-8"
                >
                  <span className="font-serif text-4xl text-brand-accent/40 font-bold">{item.step}</span>
                  <div>
                    <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                    <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Promotion */}
      <section className="py-24 bg-zinc-50 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[60px] p-12 md:p-24 relative overflow-hidden flex flex-col md:flex-row items-center gap-16 shadow-2xl shadow-zinc-200/50">
            <div className="flex-1 relative z-10">
              <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">Seamless Booking</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold mb-8 leading-tight">
                Your Luxury Fleet, <br />
                <span className="italic">In Your Pocket</span>
              </h2>
              <p className="text-zinc-500 text-lg mb-10 max-w-lg leading-relaxed">
                Download the LuxeDrive app for instant bookings, real-time vehicle tracking, and exclusive mobile-only concierge services.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-zinc-800 transition-colors">
                  <Download className="w-5 h-5" />
                  App Store
                </button>
                <button className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-zinc-800 transition-colors">
                  <Download className="w-5 h-5" />
                  Google Play
                </button>
              </div>
            </div>
            
            <div className="flex-1 relative">
              <motion.div 
                initial={{ y: 100, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <div className="w-[300px] h-[600px] bg-zinc-900 rounded-[3rem] border-[8px] border-zinc-800 shadow-2xl relative overflow-hidden mx-auto">
                  <img 
                    src="https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover opacity-80"
                    alt="App Screenshot"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                    <p className="text-white font-serif text-2xl font-bold mb-2">Tesla Model S</p>
                    <p className="text-brand-accent font-bold">$350/day</p>
                    <div className="mt-6 w-full h-12 bg-brand-accent rounded-xl flex items-center justify-center font-bold text-white">Book Now</div>
                  </div>
                </div>
              </motion.div>
              {/* Decorative Circles */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-accent/5 rounded-full blur-3xl -z-0" />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6 mb-16">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8">
            <div className="max-w-2xl">
              <span className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-4 block">Client Stories</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold text-zinc-900 leading-tight">
                Trusted by the World's <br />
                <span className="italic">Most Discerning Drivers</span>
              </h2>
            </div>
            <div className="flex gap-4 mb-2">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    className="w-12 h-12 rounded-full border-4 border-white object-cover"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <div className="flex flex-col justify-center">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />)}
                </div>
                <p className="text-xs font-bold text-zinc-900">4.9/5 from 2,000+ reviews</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Infinite Marquee of Testimonials */}
        <div className="relative">
          <div className="flex whitespace-nowrap gap-6 py-4">
            <motion.div 
              animate={{ x: [0, -1920] }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex gap-6 pr-6"
            >
              {[
                { name: 'James Wilson', role: 'CEO, TechCorp', avatar: 'https://picsum.photos/seed/james/200/200', text: 'The Porsche 911 was in pristine condition. The delivery service to my hotel was seamless. Highly recommended for executive travel.' },
                { name: 'Elena Rodriguez', role: 'Fashion Designer', avatar: 'https://picsum.photos/seed/elena/200/200', text: 'Renting the Ghost for our event was the best decision. LuxeDrive provides a level of service that is truly rare in this industry.' },
                { name: 'Marcus Chen', role: 'Professional Athlete', avatar: 'https://picsum.photos/seed/marcus/200/200', text: 'The G-Wagon was perfect for our weekend getaway. Powerful, clean, and the booking process was incredibly fast and professional.' },
                { name: 'Sarah Jenkins', role: 'Art Director', avatar: 'https://picsum.photos/seed/sarah/200/200', text: 'The attention to detail is unmatched. From the scent in the car to the concierge service, everything was absolute perfection.' },
                { name: 'David Miller', role: 'Venture Capitalist', avatar: 'https://picsum.photos/seed/david/200/200', text: 'I have used many luxury rentals globally, but LuxeDrive stands out for their fleet quality and reliability. My go-to in LA.' }
              ].map((t, idx) => (
                <div 
                  key={idx}
                  className="w-[400px] bg-zinc-50 p-8 rounded-[32px] border border-zinc-100 whitespace-normal flex flex-col justify-between hover:border-brand-accent/30 transition-colors"
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />)}
                    </div>
                    <p className="text-zinc-700 italic mb-8 leading-relaxed text-lg">"{t.text}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} className="w-12 h-12 rounded-full object-cover" alt={t.name} referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-zinc-900">{t.name}</p>
                      <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
            
            {/* Duplicate for seamless loop */}
            <motion.div 
              animate={{ x: [0, -1920] }}
              transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
              className="flex gap-6 pr-6"
            >
              {[
                { name: 'James Wilson', role: 'CEO, TechCorp', avatar: 'https://picsum.photos/seed/james/200/200', text: 'The Porsche 911 was in pristine condition. The delivery service to my hotel was seamless. Highly recommended for executive travel.' },
                { name: 'Elena Rodriguez', role: 'Fashion Designer', avatar: 'https://picsum.photos/seed/elena/200/200', text: 'Renting the Ghost for our event was the best decision. LuxeDrive provides a level of service that is truly rare in this industry.' },
                { name: 'Marcus Chen', role: 'Professional Athlete', avatar: 'https://picsum.photos/seed/marcus/200/200', text: 'The G-Wagon was perfect for our weekend getaway. Powerful, clean, and the booking process was incredibly fast and professional.' },
                { name: 'Sarah Jenkins', role: 'Art Director', avatar: 'https://picsum.photos/seed/sarah/200/200', text: 'The attention to detail is unmatched. From the scent in the car to the concierge service, everything was absolute perfection.' },
                { name: 'David Miller', role: 'Venture Capitalist', avatar: 'https://picsum.photos/seed/david/200/200', text: 'I have used many luxury rentals globally, but LuxeDrive stands out for their fleet quality and reliability. My go-to in LA.' }
              ].map((t, idx) => (
                <div 
                  key={idx + 10}
                  className="w-[400px] bg-zinc-50 p-8 rounded-[32px] border border-zinc-100 whitespace-normal flex flex-col justify-between hover:border-brand-accent/30 transition-colors"
                >
                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-brand-accent text-brand-accent" />)}
                    </div>
                    <p className="text-zinc-700 italic mb-8 leading-relaxed text-lg">"{t.text}"</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} className="w-12 h-12 rounded-full object-cover" alt={t.name} referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-zinc-900">{t.name}</p>
                      <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Gradient Overlays for Marquee */}
          <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-zinc-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <div className="sticky top-32">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <HelpCircle className="w-8 h-8 text-brand-accent" />
                </div>
                <h2 className="font-serif text-4xl font-bold mb-6 leading-tight">Frequently Asked <span className="italic">Questions</span></h2>
                <p className="text-zinc-500 mb-8">Everything you need to know about our luxury rental process and policies.</p>
                <Link to="/contact" className="text-brand-accent font-bold flex items-center gap-2 hover:underline">
                  Still have questions? Contact us
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
            
            <div className="md:w-2/3 bg-white rounded-[40px] p-8 md:p-12 shadow-xl shadow-zinc-200/50">
              <FAQItem 
                question="What are the requirements to rent a luxury vehicle?" 
                answer="To rent from LuxeDrive, you must be at least 25 years old, possess a valid driver's license, and have a major credit card for the security deposit. International drivers may need an International Driving Permit."
              />
              <FAQItem 
                question="Do you offer delivery and pickup services?" 
                answer="Yes, we offer flexible delivery and pickup services to airports, hotels, and private residences within our service areas. Delivery within 10 miles of our hubs is complimentary."
              />
              <FAQItem 
                question="Is insurance included in the rental price?" 
                answer="All our rentals include standard liability insurance. We also offer premium collision damage waivers and supplemental liability protection for additional peace of mind."
              />
              <FAQItem 
                question="Can I drive the vehicle out of state?" 
                answer="Yes, most of our vehicles can be driven out of state within the continental US. However, please inform your concierge during booking as some high-performance models may have specific geographic restrictions."
              />
              <FAQItem 
                question="What is your cancellation policy?" 
                answer="We offer free cancellation up to 48 hours before your booking starts. Cancellations made within 48 hours may be subject to a one-day rental fee."
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1631214524020-5e18417f0714?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover"
            alt="CTA Background"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="font-serif text-5xl md:text-7xl text-white font-bold mb-8">Ready to <span className="italic text-brand-accent">Start Your Engine?</span></h2>
          <p className="text-zinc-400 text-xl mb-12 max-w-2xl mx-auto">Join thousands of satisfied drivers and experience the ultimate in automotive luxury today.</p>
          <Link 
            to="/fleet" 
            className="inline-block bg-brand-accent text-white px-12 py-6 rounded-full font-bold text-xl hover:bg-orange-600 transition-all shadow-2xl shadow-brand-accent/20"
          >
            Book Your Dream Car Now
          </Link>
        </div>
      </section>
    </div>
  );
};
