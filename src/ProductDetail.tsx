import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS, getWhatsAppLink } from './constants';
import { ArrowLeft, MessageCircle, Truck, ShieldCheck, Sparkles, Heart, Share2 } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-8">
        <h1 className="text-4xl font-serif text-peacock-blue mb-8">Product Not Found</h1>
        <Link to="/collection" className="btn-sand">Back to Collection</Link>
      </div>
    );
  }

  const allImages = [product.mainImage, ...product.images];

  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-peacock-blue/40 mb-12">
          <Link to="/" className="hover:text-peacock-blue transition-colors">Home</Link>
          <span>/</span>
          <Link to="/collection" className="hover:text-peacock-blue transition-colors">Collection</Link>
          <span>/</span>
          <span className="text-peacock-blue">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left: Image Gallery */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4">
            {/* Thumbnails */}
            <div className="col-span-2 space-y-4">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`aspect-[3/4] w-full bg-[#f6f6f6] overflow-hidden border-2 transition-all ${
                    activeImage === idx ? 'border-peacock-blue' : 'border-transparent'
                  }`}
                >
                  <img 
                    src={`/${img}.jpg`} 
                    alt="Thumbnail" 
                    className="w-full h-full object-cover mix-blend-multiply"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${product.id}-${idx}/200/300`;
                    }}
                  />
                </button>
              ))}
            </div>

            {/* Main Image */}
            <div className="col-span-10 aspect-[3/4] bg-[#f6f6f6] overflow-hidden relative">
              <motion.img 
                key={activeImage}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={`/${allImages[activeImage]}.jpg`} 
                alt={product.name}
                className="w-full h-full object-cover mix-blend-multiply"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${product.id}-${activeImage}/800/1200`;
                }}
              />
              <div className="absolute top-6 left-6">
                <span className="bg-blue-500 text-white px-4 py-1.5 text-[10px] font-black uppercase tracking-widest">NEW</span>
              </div>
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h4 className="text-sm font-black uppercase tracking-widest text-peacock-blue mb-2">SheMor</h4>
                <h1 className="text-4xl font-serif text-peacock-blue leading-tight">{product.name}</h1>
              </div>
              <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center text-peacock-blue hover:bg-peacock-blue hover:text-white transition-all">
                  <Heart size={18} />
                </button>
                <button className="w-10 h-10 rounded-full border border-peacock-blue/10 flex items-center justify-center text-peacock-blue hover:bg-peacock-blue hover:text-white transition-all">
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            <div className="space-y-8 mb-12">
              <p className="text-peacock-blue/60 text-sm leading-relaxed tracking-wide">
                {product.description}
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-peacock-blue">
                  <Truck size={18} className="text-peacock-blue/40" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Pan India Delivery via WhatsApp</span>
                </div>
                <div className="flex items-center gap-3 text-peacock-blue">
                  <ShieldCheck size={18} className="text-peacock-blue/40" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Premium Quality Assured</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="space-y-4">
              <a
                href={getWhatsAppLink(`Hi Sheमोर, I'm interested in ${product.name} (${product.id}). Please share more details.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-4 py-5 bg-peacock-blue text-white font-black uppercase tracking-[0.2em] text-[11px] transition-all hover:bg-black shadow-xl"
              >
                <MessageCircle size={20} />
                Enquire via WhatsApp
              </a>
              <p className="text-center text-[9px] text-peacock-blue/40 uppercase tracking-widest font-black">
                No Prices Displayed • Best Rates on Enquiry
              </p>
            </div>

            {/* Highlights */}
            <div className="mt-12 pt-12 border-t border-peacock-blue/5">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-peacock-blue mb-6">Product Highlights</h4>
              <ul className="grid grid-cols-2 gap-y-4 gap-x-8">
                {['Handcrafted', 'Premium Fabric', 'Custom Fitting', 'Dry Clean Only'].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-peacock-blue/60 text-[11px] font-medium uppercase tracking-wider">
                    <div className="w-1 h-1 bg-peacock-blue/20 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-32 pt-20 border-t border-peacock-blue/5">
          <h2 className="text-3xl font-serif text-peacock-blue mb-12">You May Also <span className="editorial-text italic">Like</span></h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {PRODUCTS.filter(p => p.id !== product.id).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="group">
                <div className="aspect-[3/4] bg-[#f6f6f6] overflow-hidden mb-4">
                  <img 
                    src={`/${p.id}.jpg`} 
                    alt={p.name} 
                    className="w-full h-full object-cover mix-blend-multiply transition-transform group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = `https://picsum.photos/seed/${p.id}/400/600`;
                    }}
                  />
                </div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-peacock-blue mb-1">SheMor</h4>
                <p className="text-[10px] text-peacock-blue/60 uppercase tracking-wider">{p.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
