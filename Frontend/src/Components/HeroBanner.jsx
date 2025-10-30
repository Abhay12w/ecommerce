import React from "react";
import { motion } from "framer-motion";

const HeroBanner = () => {
  return (
    <section className="relative w-full h-[80vh] bg-black overflow-hidden">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1950&q=80"
        alt="Ralph Lauren Promo"
        className="absolute inset-0 w-full h-full object-cover opacity-70"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-serif tracking-[5px] text-[#c5a572]"
        >
          THE AUTUMN COLLECTION
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-4 text-lg md:text-xl text-gray-200"
        >
          Refined. Timeless. Distinctly Ralph Lauren.
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="mt-8 px-8 py-3 border border-[#c5a572] text-[#c5a572] font-medium tracking-widest hover:bg-[#c5a572] hover:text-black transition-all duration-300"
        >
          SHOP NOW
        </motion.button>
      </div>
    </section>
  );
};

export default HeroBanner;
