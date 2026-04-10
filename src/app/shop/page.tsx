'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: "Noir Classic",
    price: "$24",
    desc: "The original 18-hour steep. Bold, velvety chocolate notes with zero acidity.",
    tag: "Signature",
    bgColor: "bg-neutral-900",
    image: "/images/noir-classic.png"
  },
  {
    id: 2,
    name: "Noir Gold",
    price: "$32",
    desc: "Limited extraction using rare Yirgacheffe beans. Floral and bright profile.",
    tag: "Reserve",
    bgColor: "bg-stone-900",
    image: "/images/noir-gold.png"
  },
  {
    id: 3,
    name: "Noir Midnight",
    price: "$28",
    desc: "Extra-long 24-hour steep for maximum intensity. For the serious connoisseur.",
    tag: "Intense",
    bgColor: "bg-zinc-900",
    image: "/images/noir-midnight.png"
  }
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-void text-white selection:bg-gold selection:text-void">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-10 flex justify-between items-center bg-transparent backdrop-blur-sm border-b border-white/5">
        <Link href="/" className="text-white text-xl font-bold tracking-[0.3em] hover:text-gold transition-colors">ORIGIN NOIR</Link>
        <div className="flex gap-10 text-[10px] tracking-[0.2em] uppercase text-white/60">
          <Link href="/about" className="hover:text-white transition-colors">About</Link>
          <Link href="/shop" className="text-white">Shop</Link>
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
        </div>
      </nav>

      {/* Header */}
      <section className="pt-40 pb-20 px-10 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-gold text-sm tracking-[0.5em] uppercase mb-6">The Collection</h1>
          <h2 className="text-5xl md:text-7xl font-light mb-20">Curated Extraction.</h2>
        </motion.div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {products.map((product, idx) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group flex flex-col h-full bg-white/[0.02] border border-white/5 rounded-3xl p-10 transition-all duration-500 hover:border-gold/20"
            >
              <div className="text-[10px] tracking-[0.3em] uppercase text-gold/60 mb-8">{product.tag}</div>
              <div className={`aspect-[3/4] ${product.bgColor} rounded-2xl mb-10 overflow-hidden relative shadow-2xl shadow-black`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-2xl font-light">{product.name}</h3>
                <span className="text-gold font-mono">{product.price}</span>
              </div>
              <p className="text-sm text-white/40 leading-relaxed font-light mb-10 flex-grow">
                {product.desc}
              </p>
              <button className="w-full py-4 border border-white/10 rounded-full text-[10px] tracking-widest uppercase hover:bg-white hover:text-void transition-all duration-500 font-bold">
                Add to Ritual
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Subscription CTA */}
      <section className="py-32 px-10 bg-neutral-950 mt-20 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-light mb-8 italic">Never run out of inspiration.</h2>
          <p className="text-white/40 font-light mb-12 leading-relaxed">
            Join the Noir Circle. Monthly shipments of our Reserve collections, delivered to your door at peak freshness.
          </p>
          <div className="flex items-center gap-4 bg-white/5 p-2 rounded-full border border-white/10 pr-2">
            <input 
              type="text" 
              placeholder="YOUR@EMAIL.COM" 
              className="bg-transparent flex-grow px-8 text-xs tracking-widest outline-none uppercase font-light"
            />
            <button className="px-8 py-3 bg-gold text-void rounded-full text-[10px] tracking-widest uppercase font-bold hover:bg-white transition-colors duration-500 whitespace-nowrap">
              Subscribe Free
            </button>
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
