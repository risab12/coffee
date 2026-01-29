
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Menu as MenuIcon, 
  X, 
  Coffee, 
  Clock, 
  MapPin, 
  Phone, 
  Instagram, 
  Facebook, 
  Twitter,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import Menu from './pages/Menu';
import Booking from './pages/Booking';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import { BUSINESS_INFO } from './constants.tsx';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Removed 'Book a Table' from here to avoid redundancy with the 'Reserve' button
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className={`p-2 rounded-lg ${scrolled ? 'bg-amber-900' : 'bg-white/90'}`}>
              <Coffee className={scrolled ? 'text-white' : 'text-amber-900'} size={24} />
            </div>
            <span className={`text-2xl font-bold tracking-tight serif ${scrolled ? 'text-amber-900' : 'text-white drop-shadow-md'}`}>
              The 4 Stories
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-amber-600 ${
                  location.pathname === link.path 
                    ? 'text-amber-700 font-semibold' 
                    : scrolled ? 'text-gray-700' : 'text-white drop-shadow-sm'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/booking"
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                scrolled 
                  ? 'bg-amber-900 text-white hover:bg-amber-800' 
                  : 'bg-white text-amber-900 hover:bg-orange-50 shadow-lg'
              }`}
            >
              Reserve
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-md ${scrolled ? 'text-amber-900' : 'text-white'}`}
            >
              {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2 border-t">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`block px-3 py-4 text-lg font-medium border-b border-gray-100 ${
                  location.pathname === link.path ? 'text-amber-800' : 'text-gray-600'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 px-3">
               <Link
                to="/booking"
                className="w-full block text-center bg-amber-900 text-white py-3 rounded-lg font-semibold"
              >
                Book a Table
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-amber-950 text-orange-50 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold serif">The 4 Stories</h3>
            <p className="text-orange-100/70 leading-relaxed">
              Experience the finest artisanal coffee and warm hospitality in the heart of Thamel. A space where stories are brewed every day.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/10 pb-2">Explore</h4>
            <ul className="space-y-2">
              <li><Link to="/menu" className="text-orange-100/70 hover:text-white transition-colors">Our Menu</Link></li>
              <li><Link to="/about" className="text-orange-100/70 hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/gallery" className="text-orange-100/70 hover:text-white transition-colors">Gallery</Link></li>
              <li><Link to="/booking" className="text-orange-100/70 hover:text-white transition-colors">Reservations</Link></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
              <Clock size={18} /> Opening Hours
            </h4>
            <ul className="space-y-2">
              {BUSINESS_INFO.hours.map((h, i) => (
                <li key={i} className="flex justify-between text-orange-100/70">
                  <span>{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold border-b border-white/10 pb-2 flex items-center gap-2">
              <MapPin size={18} /> Contact
            </h4>
            <div className="space-y-3 text-orange-100/70">
              <p className="flex items-start gap-2">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>{BUSINESS_INFO.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone size={18} className="flex-shrink-0" />
                <span>{BUSINESS_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Coffee size={18} className="flex-shrink-0" />
                <span>{BUSINESS_INFO.email}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-sm text-orange-100/40">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved. Crafted with love in Kathmandu.</p>
        </div>
      </div>
    </footer>
  );
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-cream text-cafe-brown selection:bg-amber-200">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
