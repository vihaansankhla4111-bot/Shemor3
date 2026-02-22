import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Clock, 
  Menu, 
  X,
  Truck,
  ArrowUp
} from 'lucide-react';
import { 
  WHATSAPP_NUMBER, 
  INSTAGRAM_URL, 
  ADDRESS, 
  getWhatsAppLink,
  INSTAGRAM_HANDLE,
  REELS
} from './constants';

import Home from './Home';
import Collection from './Collection';
import ProductDetail from './ProductDetail';
import ReelModal from './components/ReelModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Collection', href: '/collection' },
    { name: 'Visit Us', href: '/#visit' },
  ];

  const isDark = isScrolled || pathname !== '/';
  const textColor = isDark ? 'text-peacock-blue' : 'text-white';

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-xl py-3 border-b border-peacock-blue/5 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-[1400px] mx-auto px-8 flex justify-between items-center">
        {/* Left: Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            link.href.startsWith('/#') ? (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors hover:text-sand ${textColor}`}
              >
                {link.name}
              </a>
            ) : (
              <Link 
                key={link.name} 
                to={link.href}
                className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-colors hover:text-sand ${textColor}`}
              >
                {link.name}
              </Link>
            )
          ))}
        </div>

        {/* Center: Logo */}
        <Link to="/" className="flex flex-col items-center group">
          <div className={`transition-all duration-700 ${isScrolled ? 'w-10 h-10' : 'w-14 h-14'} rounded-full overflow-hidden bg-transparent p-1 group-hover:scale-110 flex items-center justify-center`}>
            <img 
              src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0-0.png" 
              alt="Sheमोर" 
              className={`w-full h-full object-contain ${!isDark ? 'invert brightness-0' : ''}`} 
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
                const span = (e.target as HTMLImageElement).nextElementSibling;
                if (span) {
                  span.classList.remove('opacity-0');
                  span.classList.add('opacity-100');
                }
              }}
            />
            <span className={`font-serif font-bold text-[10px] ${isDark ? 'text-peacock-blue' : 'text-white'} absolute opacity-0 transition-opacity`}>SheMor</span>
          </div>
        </Link>

        {/* Right: CTA */}
        <div className="hidden lg:flex items-center gap-8">
          <div className="flex flex-col items-end mr-4">
            <span className="text-[8px] uppercase tracking-widest font-bold text-gold-luxury">Pan India Delivery</span>
            <span className={`text-[7px] uppercase tracking-widest font-bold ${isDark ? 'text-peacock-blue/40' : 'text-white/60'}`}>Via WhatsApp</span>
          </div>
          <a 
            href={getWhatsAppLink("Hi Sheमोर, I'd like to order from your collection.")}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.3em] font-bold transition-all shadow-lg ${isDark ? 'bg-peacock-blue text-white hover:bg-sand' : 'bg-white text-peacock-blue hover:bg-gold-luxury hover:text-white'}`}
          >
            Order Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-peacock-blue"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[90] flex flex-col items-center justify-center gap-10"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-3xl font-serif text-peacock-blue hover:text-sand transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <a
              href={getWhatsAppLink("Hi Sheमोर, I'd like to order.")}
              className="px-12 py-4 bg-peacock-blue text-white rounded-full font-bold uppercase tracking-widest text-xs"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Order Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const [activeReel, setActiveReel] = useState<string | null>(null);

  return (
    <footer className="bg-white text-peacock-blue pt-32 pb-12 border-t border-peacock-blue/5">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="grid lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <img 
              src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0-0.png" 
              alt="Sheमोर" 
              className="w-24 h-auto mb-8" 
            />
            <p className="text-peacock-blue/60 leading-relaxed mb-8 text-sm">
              Premium ethnic wear boutique in Kota. Rent or own designer lehengas, sarees, and occasion wear. Delivery all across India.
            </p>
            <div className="flex gap-4">
              <a href={INSTAGRAM_URL} className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href={getWhatsAppLink("Hello")} className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-peacock-blue/60">
              <li><Link to="/" className="hover:text-sand transition-colors">Home</Link></li>
              <li><Link to="/collection" className="hover:text-sand transition-colors">Collection</Link></li>
              <li><a href="/#visit" className="hover:text-sand transition-colors">Visit Us</a></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Contact</h4>
            <div className="space-y-4 text-sm text-peacock-blue/60">
              <div className="flex gap-3">
                <MapPin size={16} className="shrink-0 text-gold-luxury" />
                <p>{ADDRESS}</p>
              </div>
              <div className="flex gap-3">
                <Phone size={16} className="shrink-0 text-gold-luxury" />
                <p>+91 {WHATSAPP_NUMBER.slice(2)}</p>
              </div>
              <div className="flex gap-3">
                <Truck size={16} className="shrink-0 text-gold-luxury" />
                <p>Pan India Delivery via WhatsApp</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold mb-8">Instagram</h4>
            <div className="grid grid-cols-3 gap-2">
              {REELS.slice(0, 6).map((reel) => (
                <div 
                  key={reel.id} 
                  onClick={() => setActiveReel(reel.id)}
                  className="aspect-square rounded-lg overflow-hidden bg-cream group cursor-pointer border border-peacock-blue/5"
                >
                  <img 
                    src={reel.cover} 
                    alt="IG Post" 
                    className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${reel.id}/300/300`;
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-peacock-blue/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest text-peacock-blue/40 font-bold">
            © 2025 Sheमोर Rentals. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <span className="text-[10px] uppercase tracking-widest text-peacock-blue/40 font-bold">Privacy Policy</span>
            <span className="text-[10px] uppercase tracking-widest text-peacock-blue/40 font-bold">Terms of Service</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {activeReel && (
          <ReelModal id={activeReel} onClose={() => setActiveReel(null)} />
        )}
      </AnimatePresence>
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

const App = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 1000);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <div className="relative">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/product/:id" element={<ProductDetail />} />
        </Routes>
        <Footer />

        {/* Floating WhatsApp */}
        <a 
          href={getWhatsAppLink("Hello Sheमोर, I'm browsing your website and have a question.")}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
        >
          <MessageCircle size={32} />
        </a>

        {/* Scroll Top */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="fixed bottom-28 right-8 z-[100] w-12 h-12 bg-peacock-blue text-white rounded-full flex items-center justify-center shadow-xl hover:bg-sand transition-colors"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </Router>
  );
};

export default App;
