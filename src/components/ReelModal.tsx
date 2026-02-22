import React from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

interface ReelModalProps {
  id: string;
  onClose: () => void;
}

const ReelModal = ({ id, onClose }: ReelModalProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-black/95 backdrop-blur-xl"
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 text-white/60 hover:text-white transition-colors z-50"
      >
        <X size={40} />
      </button>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-[450px] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={`https://www.instagram.com/reel/${id}/embed/`}
          className="w-full h-full border-0"
          allowFullScreen
          scrolling="no"
        />
      </motion.div>
    </motion.div>
  );
};

export default ReelModal;
