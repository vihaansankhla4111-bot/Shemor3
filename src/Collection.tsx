import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from './constants';
import { Search, Heart, Plus, LayoutGrid, ChevronRight } from 'lucide-react';

const Collection = () => {
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...new Set(PRODUCTS.map(p => p.category))];

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesFilter = filter === 'All' || p.category === filter;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-32 pb-20 bg-white min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-12">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-serif text-peacock-blue">
              Featured <span className="editorial-text italic">Dresses</span>
            </h1>
            
            {/* Pagination UI like in the image */}
            <div className="hidden md:flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((num) => (
                <button 
                  key={num}
                  className={`w-8 h-8 flex items-center justify-center text-[10px] font-black transition-colors ${
                    num === 1 ? 'bg-black text-white' : 'bg-white text-peacock-blue hover:bg-peacock-blue/5'
                  }`}
                >
                  {num}
                </button>
              ))}
              <button className="w-8 h-8 flex items-center justify-center text-peacock-blue hover:bg-peacock-blue/5">
                <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Filters & Search - Minimalist */}
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between border-b border-peacock-blue/10 pb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-5 py-2 text-[10px] font-bold uppercase tracking-widest transition-all duration-300 ${
                    filter === cat 
                      ? 'text-peacock-blue border-b-2 border-peacock-blue' 
                      : 'text-peacock-blue/40 hover:text-peacock-blue'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-64">
              <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-peacock-blue/30" size={16} />
              <input 
                type="text"
                placeholder="SEARCH COLLECTION"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-peacock-blue/10 focus:outline-none focus:border-peacock-blue transition-colors text-[10px] font-bold tracking-widest uppercase"
              />
            </div>
          </div>
        </div>

        {/* Product Grid - Boxy E-commerce Style */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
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
          </AnimatePresence>
        </div>

        {filteredProducts.length > 0 && (
          <div className="mt-20 flex justify-center items-center gap-1">
            {[1, 2, 3, 4, 5].map((num) => (
              <button 
                key={num}
                className={`w-10 h-10 flex items-center justify-center text-[11px] font-black transition-colors ${
                  num === 1 ? 'bg-black text-white' : 'bg-white text-peacock-blue border border-peacock-blue/5 hover:bg-peacock-blue/5'
                }`}
              >
                {num}
              </button>
            ))}
            <button className="w-10 h-10 flex items-center justify-center text-peacock-blue border border-peacock-blue/5 hover:bg-peacock-blue/5">
              <ChevronRight size={16} />
            </button>
          </div>
        )}

        {filteredProducts.length === 0 && (
          <div className="py-32 text-center">
            <p className="text-peacock-blue/40 font-serif text-2xl">No items found.</p>
            <button 
              onClick={() => {setFilter('All'); setSearchQuery('');}}
              className="mt-8 text-peacock-blue font-bold uppercase tracking-widest text-[10px] border-b border-peacock-blue"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Collection;
