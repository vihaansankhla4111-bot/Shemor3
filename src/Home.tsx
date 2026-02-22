import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import ReelModal from './components/ReelModal';
import { 
  Instagram, 
  MessageCircle, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  ChevronLeft,
  Star, 
  Quote, 
  Play, 
  ArrowRight, 
  Users,
  Store,
  Scissors,
  Gem,
  Sparkles,
  Truck,
  ShieldCheck,
  LayoutGrid,
  Heart,
  Plus,
  X
} from 'lucide-react';
import { 
  BRAND_NAME, 
  WHATSAPP_NUMBER, 
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL, 
  ADDRESS, 
  COLLECTIONS, 
  REELS, 
  HERO_SLIDES,
  TESTIMONIALS, 
  getWhatsAppLink,
  FAQS,
  IN_STORE_SERVICES,
  PRODUCTS,
  SINCE_YEAR,
  CUSTOMER_COUNT
} from './constants';

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, currentIndex]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[currentIndex];

  return (
    <section className="relative h-[85vh] md:h-screen w-full overflow-hidden bg-black">
      {/* Split Background with Smooth Transitions */}
      <div className="absolute inset-0 flex">
        <motion.div 
          initial={false}
          animate={{ backgroundColor: currentSlide.leftBg }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-1/2 h-full relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 peacock-pattern-overlay" />
        </motion.div>
        <motion.div 
          initial={false}
          animate={{ backgroundColor: currentSlide.rightBg }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="w-1/2 h-full relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10 peacock-pattern-overlay" />
        </motion.div>
      </div>

      {/* Floating Particles for "Graphics" Flair */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: "100vh" }}
            animate={{ 
              opacity: [0, 0.6, 0],
              y: ["100vh", "-20vh"],
              x: [Math.random() * 100 + "%", (Math.random() * 100 + 10) + "%"]
            }}
            transition={{ 
              duration: 12 + Math.random() * 15,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
            className="absolute w-[2px] h-[2px] bg-gold-luxury/60 rounded-full blur-[1px]"
          />
        ))}
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 w-full h-full max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:grid md:grid-cols-12 items-center">
        
        {/* Left Content: Brand & Tagline */}
        <div className="w-full md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left pt-20 md:pt-0 order-2 md:order-1">
          <motion.div
            key={`brand-${currentIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6 md:mb-12 flex flex-col items-center md:items-start"
          >
            <div className="relative mb-6">
              <img 
                src="https://storage.googleapis.com/static.aistudio.google.com/content/file-0-0.png" 
                alt="Sheमोर" 
                className="w-20 md:w-32 h-auto invert brightness-0 mx-auto md:mx-0" 
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                  const span = (e.target as HTMLImageElement).nextElementSibling;
                  if (span) span.classList.remove('hidden');
                }}
              />
              <span className="hidden text-4xl font-serif font-bold text-gold-luxury tracking-[0.2em] drop-shadow-[0_0_10px_rgba(197,160,89,0.5)]">Sheमोर</span>
            </div>
            <h2 className="text-gold-luxury font-cinzel text-[10px] md:text-xs tracking-[0.4em] font-bold uppercase mb-4">
              {currentSlide.tagline}
            </h2>
          </motion.div>

          <motion.div
            key={`cta-${currentIndex}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link 
              to="/collection"
              className="group relative inline-flex items-center gap-4 py-3 md:py-4 px-8 md:px-10 border border-gold-luxury/30 rounded-full hover:bg-gold-luxury hover:text-black transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gold-luxury translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-bold text-white group-hover:text-black">Shop New Arrivals</span>
              <ArrowRight size={16} className="relative group-hover:translate-x-2 transition-transform text-gold-luxury group-hover:text-black" />
            </Link>
          </motion.div>

          {/* Pagination Dots (Left) */}
          <div className="hidden md:flex gap-4 mt-16">
            {HERO_SLIDES.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(index);
                }}
                className="group relative p-2"
              >
                <div className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  index === currentIndex ? "bg-gold-luxury scale-150" : "bg-white/20 group-hover:bg-white/40"
                }`} />
                {index === currentIndex && (
                  <motion.div 
                    layoutId="activeDot"
                    className="absolute inset-0 border border-gold-luxury rounded-full"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Center: Model & The Glow Halo */}
        <div className="relative w-full md:col-span-4 h-[40vh] md:h-full flex items-center justify-center order-1 md:order-2">
          {/* The Golden Halo Glow - Requested Effect */}
          <motion.div 
            key={`halo-${currentIndex}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0.4, 0.6, 0.4],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-[280px] h-[280px] md:w-[550px] md:h-[550px] rounded-full z-0"
            style={{ 
              boxShadow: "0 0 150px 40px rgba(255, 215, 0, 0.6)",
              border: "2px solid rgba(255, 215, 0, 0.3)"
            }}
          />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={`model-${currentIndex}`}
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.1, y: -40 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full flex items-center justify-center"
            >
              <img 
                src={currentSlide.image}
                alt={currentSlide.title}
                className="h-[85%] md:h-[92%] w-auto object-contain drop-shadow-[0_50px_100px_rgba(0,0,0,0.7)]"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/fashion-model-${currentIndex}/800/1200`;
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Content: Product Details & Controls */}
        <div className="w-full md:col-span-4 flex flex-col items-center md:items-end text-center md:text-right pb-12 md:pb-0 order-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`details-${currentIndex}`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.8 }}
              className="flex flex-col items-center md:items-end"
            >
              <h1 className="text-2xl md:text-5xl lg:text-6xl font-serif text-white mb-4 md:mb-8 tracking-tight leading-tight">
                {currentSlide.title}
              </h1>
              <div className="space-y-2 md:space-y-3 mb-8 md:mb-14">
                {currentSlide.description.split('\n').map((line, i) => (
                  <motion.p 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="text-[9px] md:text-xs text-gold-luxury/80 uppercase tracking-[0.3em] font-bold"
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex gap-4 md:gap-6 items-center">
            <button 
              onClick={handlePrev}
              className="w-10 h-10 md:w-16 md:h-16 rounded-full border border-gold-luxury/20 flex items-center justify-center text-white hover:bg-gold-luxury hover:text-black transition-all duration-500 group"
            >
              <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={handleNext}
              className="w-10 h-10 md:w-16 md:h-16 rounded-full border border-gold-luxury/20 flex items-center justify-center text-white hover:bg-gold-luxury hover:text-black transition-all duration-500 group"
            >
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Pagination Dots */}
          <div className="flex md:hidden gap-3 mt-8">
            {HERO_SLIDES.map((_, index) => (
              <div 
                key={index}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  index === currentIndex ? "bg-gold-luxury w-6" : "bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-30"
      >
        <span className="text-[8px] uppercase tracking-[0.4em] text-white/40 font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold-luxury to-transparent" />
      </motion.div>

      {/* Subtle Background Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <motion.h2 
          key={`bg-text-${currentIndex}`}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 0.05, y: 0 }}
          className="text-[25vw] font-serif text-white leading-none uppercase tracking-tighter"
        >
          SHEMOR
        </motion.h2>
      </div>
    </section>
  );
};

const ProductPreview = () => {
  const previewProducts = PRODUCTS.slice(0, 8); // Show 8 items in a 4-column grid

  return (
    <section className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-serif text-peacock-blue mb-4">
              Featured <span className="editorial-text italic">Collection</span>
            </h2>
            <p className="text-peacock-blue/40 text-[10px] font-black uppercase tracking-[0.3em]">
              Kota's Most Exclusive Rental & Retail Gallery
            </p>
          </div>
          <Link to="/collection" className="text-[10px] font-black uppercase tracking-widest text-peacock-blue border-b-2 border-peacock-blue pb-1 hover:text-sand hover:border-sand transition-all">
            View All Products
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          {previewProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <Link to={`/product/${product.id}`} className="block relative">
                {/* Image Box */}
                <div className="aspect-[3/4] bg-[#f6f6f6] overflow-hidden relative mb-4">
                  <img 
                    src={`/${product.id}.jpg`} 
                    alt={product.name}
                    className="w-full h-full object-cover mix-blend-multiply transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${product.id}/800/1000`;
                    }}
                  />
                  
                  {/* Top Right Icon */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <LayoutGrid size={14} className="text-peacock-blue" />
                  </div>

                  {/* Quick View Button */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-full py-3 bg-white/90 backdrop-blur-md text-[9px] font-black uppercase tracking-[0.2em] text-center text-peacock-blue shadow-lg">
                      Quick View
                    </div>
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-peacock-blue leading-tight">
                      SheMor
                    </h4>
                    <p className="text-[11px] text-peacock-blue/60 font-medium uppercase tracking-wider">
                      {product.name}
                    </p>
                    <div className="flex items-center gap-2 pt-1">
                      <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">NEW</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <button className="text-peacock-blue/20 hover:text-peacock-blue transition-colors">
                      <Heart size={16} />
                    </button>
                    <button className="text-peacock-blue/20 hover:text-peacock-blue transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const InstagramSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeReel, setActiveReel] = useState<string | null>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="instagram" className="py-32 bg-cream/30 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-gold-luxury font-cinzel text-xs tracking-[0.4em] mb-4 block font-bold uppercase">CURATED FEED</span>
            <h2 className="text-5xl md:text-7xl font-serif text-peacock-blue leading-tight">
              As Seen On <br />
              <span className="editorial-text italic">Instagram</span>
            </h2>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              <button 
                onClick={() => scroll('left')}
                className="w-12 h-12 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all"
              >
                <ChevronRight size={20} className="rotate-180" />
              </button>
              <button 
                onClick={() => scroll('right')}
                className="w-12 h-12 rounded-full border border-peacock-blue/10 flex items-center justify-center hover:bg-peacock-blue hover:text-white transition-all"
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <a 
              href={INSTAGRAM_URL} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex items-center gap-4 text-peacock-blue font-bold text-[11px] uppercase tracking-[0.2em]"
            >
              Follow @{INSTAGRAM_HANDLE}
              <div className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center group-hover:bg-peacock-blue group-hover:text-white transition-all">
                <ArrowRight size={16} />
              </div>
            </a>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-6 md:gap-8 overflow-x-auto pb-12 no-scrollbar snap-x snap-mandatory"
        >
          {REELS.map((reel, index) => (
            <motion.div
              key={reel.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="snap-start shrink-0 w-[280px] md:w-[320px] aspect-[9/16] rounded-3xl overflow-hidden cursor-pointer relative group bg-black"
              onClick={() => setActiveReel(reel.id)}
            >
              <img 
                src={reel.cover} 
                alt="Instagram Reel Cover" 
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${reel.id}/450/800`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                    <Play size={16} className="text-white fill-current ml-1" />
                  </div>
                  <span className="text-[10px] text-white font-bold uppercase tracking-widest">Watch Reel</span>
                </div>
              </div>
              <Instagram className="absolute top-6 right-6 text-white/50 group-hover:text-white transition-colors" size={20} />
            </motion.div>
          ))}
        </div>
      </div>
      
      <AnimatePresence>
        {activeReel && (
          <ReelModal id={activeReel} onClose={() => setActiveReel(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

const VisitUs = () => {
  return (
    <section id="visit" className="py-24 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="mb-16 text-center">
          <span className="text-gold-luxury font-cinzel text-xs tracking-[0.4em] mb-4 block font-bold uppercase">Visit Our Boutique</span>
          <h2 className="text-5xl md:text-6xl font-serif text-peacock-blue">
            Experience <span className="editorial-text italic">The Store</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-cream/30 p-8 rounded-[2rem] border border-peacock-blue/5">
              <div className="space-y-10">
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-peacock-blue text-white flex items-center justify-center shrink-0 shadow-lg">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-peacock-blue mb-2">Location</h4>
                    <p className="text-peacock-blue/70 text-sm leading-relaxed">{ADDRESS}</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-peacock-blue text-white flex items-center justify-center shrink-0 shadow-lg">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-peacock-blue mb-2">Store Hours</h4>
                    <p className="text-peacock-blue/70 text-sm">Mon - Sat: 11:00 AM - 8:30 PM</p>
                    <p className="text-peacock-blue/70 text-sm italic">Sunday: Open by Request</p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-xl bg-peacock-blue text-white flex items-center justify-center shrink-0 shadow-lg">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-widest text-peacock-blue mb-2">Contact</h4>
                    <p className="text-peacock-blue/70 text-sm">+91 {WHATSAPP_NUMBER.slice(2)}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 space-y-4">
                <a 
                  href="https://maps.app.goo.gl/5PTSC8GEhCtNyZnw7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 bg-peacock-blue text-white rounded-xl text-[10px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-3 hover:bg-black transition-all shadow-xl"
                >
                  <MapPin size={14} />
                  Get Directions
                </a>
                <a 
                  href={getWhatsAppLink("Hi Sheमोर, I'm planning to visit your store.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 border border-peacock-blue text-peacock-blue rounded-xl text-[10px] uppercase tracking-[0.2em] font-bold flex items-center justify-center gap-3 hover:bg-peacock-blue hover:text-white transition-all"
                >
                  <MessageCircle size={14} />
                  Chat with Us
                </a>
              </div>
            </div>

            <div className="relative aspect-video rounded-[2rem] overflow-hidden shadow-xl group">
              <img 
                src="/shop.jpg" 
                alt="Store Interior" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://picsum.photos/seed/shop-interior/800/600";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-peacock-blue/60 to-transparent flex items-end p-6">
                <span className="text-white text-[10px] font-bold uppercase tracking-widest">Our Boutique Interior</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 h-[500px] lg:h-[700px]">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white bg-cream/20 relative"
            >
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.74415418469!2d75.8454238753811!3d25.17810497772412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396f9b0029b9328b%3A0x67175266669!2sSheMor%20Rentals%20%7C%20Best%20Lehenga%20Rental%20Collection%7C%20Indo%20Western%20%7C%20Suits!5e0!3m2!1sen!2sin!4v1708620000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-xl flex items-center gap-3 z-30 border border-peacock-blue/5">
                <div className="w-2.5 h-2.5 bg-emerald rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-peacock-blue">Live Store Location</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <section className="py-32 bg-peacock-blue text-white relative overflow-hidden">
      <div className="absolute inset-0 peacock-pattern-overlay opacity-5" />
      <div className="max-w-[1400px] mx-auto px-8 relative z-10">
        <div className="grid lg:grid-cols-3 gap-16 items-center">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-gold-luxury/20 flex items-center justify-center text-gold-luxury">
                <Users size={32} />
              </div>
              <div>
                <h3 className="text-4xl font-serif">{CUSTOMER_COUNT}</h3>
                <p className="text-[10px] uppercase tracking-widest text-white/50">Happy Customers</p>
              </div>
            </div>
            <h2 className="text-4xl font-serif mb-6 leading-tight">
              Trusted by <br />
              <span className="editorial-text text-gold-luxury italic">Generations</span>
            </h2>
            <p className="text-white/60 leading-relaxed">
              Serving Kota with the finest ethnic wear since {SINCE_YEAR}. Our commitment to quality and style remains timeless.
            </p>
          </div>

          <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.slice(0, 2).map((t, i) => (
              <div key={i} className="glass-panel p-12 rounded-3xl relative">
                <Quote className="absolute top-8 right-8 text-gold-luxury/10" size={60} />
                <div className="flex gap-1 text-gold-luxury mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-xl font-serif italic mb-8 leading-relaxed">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-luxury/20 flex items-center justify-center font-bold text-gold-luxury">
                    {t.name[0]}
                  </div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <main>
      <Hero />
      <ProductPreview />
      <InstagramSection />
      <VisitUs />
      <SocialProof />
    </main>
  );
};

export default Home;
