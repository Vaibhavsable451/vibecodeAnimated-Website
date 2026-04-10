'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-void text-white selection:bg-gold selection:text-void">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-10 flex justify-between items-center bg-transparent backdrop-blur-sm border-b border-white/5">
        <Link href="/" className="text-white text-xl font-bold tracking-[0.3em] hover:text-gold transition-colors">ORIGIN NOIR</Link>
        <div className="flex gap-10 text-[10px] tracking-[0.2em] uppercase text-white/60">
          <Link href="/about" className="text-white">About</Link>
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="text-gold text-sm tracking-[0.5em] uppercase mb-6">The Philosophy</h1>
          <h2 className="text-5xl md:text-8xl font-light leading-[1.1] mb-12 max-w-4xl">
            Where time and temperature meet perfection.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-20 items-center mt-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-[4/5] bg-neutral-900 rounded-2xl overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-void/80 z-10" />
            <img 
              src="/images/about-extraction.png" 
              alt="Origin Noir Extraction Process" 
              className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105"
            />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <h3 className="text-3xl font-light text-white/90">The 18-Hour Ritual</h3>
            <p className="text-xl text-white/60 font-light leading-relaxed">
              Most coffee is rushed. At Origin Noir, we embrace the patient art of slow extraction. Every drop of our cold brew travels through a meticulously calibrated 18-hour cycle at precisely 4°C.
            </p>
            <p className="text-lg text-white/40 font-light leading-relaxed">
              This zero-heat process ensures that none of the bitter oils are extracted, leaving behind only the pure, velvety essence of the bean. The result is a profile noted for its lack of acidity and profound chocolatey depth.
            </p>
            <div className="h-px w-full bg-white/10" />
            <div className="grid grid-cols-2 gap-10">
              <div>
                <div className="text-gold text-2xl mb-2">0%</div>
                <div className="text-xs tracking-widest uppercase text-white/40">Acidity</div>
              </div>
              <div>
                <div className="text-gold text-2xl mb-2">100%</div>
                <div className="text-xs tracking-widest uppercase text-white/40">Organic Essence</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Origin Section */}
      <section className="bg-neutral-950 py-32 px-10 mt-20">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gold text-sm tracking-[0.5em] uppercase mb-16"
          >
            Single Origin Heritage
          </motion.h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { region: "Yirgacheffe", notes: "Floral & Citric", image: "/images/origin-yirgacheffe.png" },
              { region: "Antigua", notes: "Cocoa & Spice", image: "/images/origin-antigua.png" },
              { region: "Tarrazu", notes: "Honey & Cream", image: "/images/origin-tarrazu.png" }
            ].map((origin, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.2 }}
                className="group p-0 border border-white/5 rounded-[2rem] overflow-hidden hover:border-gold/30 transition-all duration-500 bg-white/[0.02]"
              >
                <div className="aspect-square w-full relative overflow-hidden">
                  <img 
                    src={origin.image} 
                    alt={origin.region} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-10 text-center">
                  <div className="text-2xl font-light mb-2">{origin.region}</div>
                  <div className="text-gold/60 tracking-widest uppercase text-[10px]">{origin.notes}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10 text-[10px] tracking-widest text-white/20 uppercase">
          <div>&copy; 2026 Origin Noir</div>
          <div className="flex gap-10">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>Mailing List</span>
          </div>
          <Link href="/" className="text-gold">Return to Ritual</Link>
        </div>
      </footer>
    </main>
  );
}
