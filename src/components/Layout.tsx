import { Car, Shield, Zap, Clock, MapPin, Star, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';

export const Navbar = () => {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-card rounded-full px-8 py-3">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-primary p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
            <Car className="w-5 h-5 text-white" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight">LuxeDrive</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition-colors hover:text-brand-accent ${
                location.pathname === link.path ? 'text-brand-accent' : 'text-zinc-600'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          to="/fleet"
          className="bg-brand-primary text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-zinc-800 transition-colors"
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-6">
            <Car className="w-6 h-6 text-brand-accent" />
            <span className="font-serif text-2xl font-bold">LuxeDrive</span>
          </Link>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6">
            Redefining the luxury car rental experience with a curated fleet of the world's most prestigious vehicles.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Instagram className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Facebook className="w-5 h-5" /></a>
            <a href="#" className="text-zinc-400 hover:text-white transition-colors"><Twitter className="w-5 h-5" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="font-serif text-lg mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link to="/fleet" className="hover:text-white transition-colors">Our Fleet</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">Fleet</h4>
          <ul className="space-y-4 text-sm text-zinc-400">
            <li><a href="#" className="hover:text-white transition-colors">Luxury Sedans</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Sports Cars</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Premium SUVs</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Electric Performance</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg mb-6">Newsletter</h4>
          <p className="text-zinc-400 text-sm mb-4">Subscribe to receive updates on new additions to our fleet.</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Email address" 
              className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-brand-accent"
            />
            <button className="bg-brand-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-orange-600 transition-colors">
              Join
            </button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-xs">
        <p>© 2024 LuxeDrive International. All rights reserved.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};
