import CoffeeExperience from '@/components/CoffeeExperience';
import Link from 'next/link';

export const metadata = {
  title: 'Origin Noir | Premium Cold Brew Experience',
  description: 'Experience the art of slow extraction with Origin Noir. 18-hour steeped cold brew for the ultimate ritual.',
};

export default function Home() {
  return (
    <main className="min-h-screen bg-void">
      {/* Hero Section / Navigation */}
      <nav className="fixed top-0 left-0 w-full z-40 p-10 flex justify-between items-center mix-blend-difference">
        <Link href="/" className="text-white text-xl font-bold tracking-[0.3em]">ORIGIN NOIR</Link>
        <div className="flex gap-10 text-[10px] tracking-[0.2em] uppercase text-white/60">
          <Link href="/about" className="hover:text-white transition-colors">Process</Link>
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          <Link href="/shop" className="hover:text-white transition-colors">Subscribe</Link>
        </div>
      </nav>

      {/* Main Scrollytelling Experience */}
      <CoffeeExperience />

      {/* Footer / Call to action */}
      <section className="h-screen bg-void flex flex-col items-center justify-center relative z-20 px-4">
        <div className="text-center max-w-2xl">
          <h2 className="text-gold text-sm tracking-[0.5em] uppercase mb-8">The Collection</h2>
          <h3 className="text-white text-4xl md:text-6xl font-light leading-tight mb-12">
            Elegance in every drop. Redefining your morning ritual.
          </h3>
          <div className="flex flex-col md:flex-row gap-6 justify-center">
            <div className="px-10 py-4 bg-white text-void rounded-full text-xs tracking-widest uppercase font-bold cursor-pointer hover:bg-gold transition-colors duration-500">
              Get Started
            </div>
            <div className="px-10 py-4 border border-white/20 text-white rounded-full text-xs tracking-widest uppercase font-bold cursor-pointer hover:border-gold hover:text-gold transition-colors duration-500">
              Explore Blends
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-10 text-white/20 text-[8px] tracking-[0.4em] uppercase">
          &copy; 2026 Origin Noir Private Ltd. All Rights Reserved.
        </div>
      </section>
    </main>
  );
}
