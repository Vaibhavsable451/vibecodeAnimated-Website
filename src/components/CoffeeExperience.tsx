'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

const TOTAL_FRAMES = 174;

export default function CoffeeExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Scroll logic
  const { scrollYProgress } = useScroll({
    target: mounted ? containerRef : undefined,
    offset: ["start start", "end end"]
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const preloadImages = async () => {
      const promises = Array.from({ length: TOTAL_FRAMES }).map((_, i) => {
        return new Promise((resolve) => {
          const img = new Image();
          // User files are ezgif-frame-001.jpg to ezgif-frame-174.jpg
          const frameNumber = (i + 1).toString().padStart(3, '0');
          img.src = `/sequence/ezgif-frame-${frameNumber}.jpg`;
          img.onload = () => {
            loadedCount++;
            setProgress(Math.floor((loadedCount / TOTAL_FRAMES) * 100));
            resolve(img);
          };
          img.onerror = () => {
             loadedCount++;
             resolve(null);
          };
          loadedImages[i] = img;
        });
      });

      await Promise.all(promises);
      setImages(loadedImages.filter(img => img !== null) as HTMLImageElement[]);
      setIsLoading(false);
    };

    preloadImages();
  }, []);

  // Render logic
  useEffect(() => {
    const render = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx || images.length === 0) return;

      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(springProgress.get() * (TOTAL_FRAMES - 1))
      );

      const img = images[frameIndex];
      if (!img) return;

      // Clear and Draw (Object-contain logic)
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const imgWidth = img.width;
      const imgHeight = img.height;
      const ratio = Math.min(canvasWidth / imgWidth, canvasHeight / imgHeight);
      const nw = imgWidth * ratio;
      const nh = imgHeight * ratio;
      const nx = (canvasWidth - nw) / 2;
      const ny = (canvasHeight - nh) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      ctx.drawImage(img, nx, ny, nw, nh);
    };

    const unsubscribe = springProgress.on('change', render);
    // Initial render
    if (!isLoading) render();

    return () => unsubscribe();
  }, [images, isLoading, springProgress]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Scrollytelling Beats
  const beats = [
    {
      range: [0, 0.2],
      title: "ORIGIN NOIR",
      subtitle: "The art of the slow extraction.",
    },
    {
      range: [0.25, 0.45],
      title: "18-HOUR STEEP",
      subtitle: "Captured at the peak of flavor profile.",
    },
    {
      range: [0.5, 0.7],
      title: "PURE ESSENCE",
      subtitle: "Notes of dark cacao and toasted hazelnut.",
    },
    {
      range: [0.75, 0.95],
      title: "POUR PERFECTION",
      subtitle: "Elevate your morning. [Order Now]",
    }
  ];

  // Scroll Indicator Opacity
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  const toggleAudio = () => {
    if (videoRef.current) {
      if (isMuted) {
        videoRef.current.play();
        videoRef.current.muted = false;
      } else {
        videoRef.current.muted = true;
      }
      setIsMuted(!isMuted);
    }
  };

  return (
    <div ref={containerRef} className="relative h-[400vh] bg-void">
      {/* Audio Source (Hidden Video) */}
      <video 
        ref={videoRef}
        src="/Product_transition_assembled_202604091744.mp4"
        loop
        muted={isMuted}
        className="hidden"
      />

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void">
          <div className="mb-4 text-2xl font-light tracking-[0.2em] text-white">
            ORIGIN NOIR
          </div>
          <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gold"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-gold/60 font-mono">
            {progress}%
          </div>
        </div>
      )}

      {/* Audio Toggle */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={toggleAudio}
        className="fixed top-10 right-10 z-50 flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full backdrop-blur-md hover:bg-white/10 transition-colors"
      >
        <div className="flex gap-0.5 items-center h-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              animate={{ 
                height: isMuted ? 2 : [4, 12, 4],
              }}
              transition={{ 
                repeat: Infinity, 
                duration: 0.5, 
                delay: i * 0.1,
                ease: "easeInOut"
              }}
              className="w-0.5 bg-gold rounded-full"
            />
          ))}
        </div>
        <span className="text-[10px] tracking-widest uppercase text-white font-medium">
          {isMuted ? 'Sound Off' : 'Sound On'}
        </span>
      </motion.button>

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas 
          ref={canvasRef}
          className="w-full h-full object-contain pointer-events-none"
        />

        {/* Text Overlays */}
        <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
          {!isLoading && beats.map((beat, index) => (
            <BeatText 
              key={index} 
              beat={beat} 
              scrollYProgress={springProgress} 
            />
          ))}
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          style={{ opacity: scrollIndicatorOpacity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase text-white/40">Scroll to Brew</span>
          <motion.div 
            animate={{ y: [0, 10, 0], opacity: [0.4, 1, 0.4] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-1.5 h-1.5 rounded-full bg-gold"
          />
        </motion.div>
      </div>
    </div>
  );
}

function BeatText({ beat, scrollYProgress }: { beat: any, scrollYProgress: any }) {
  // Mapping opacity and Y position
  // Logic: In at range[0], Out at range[1]
  const midStart = beat.range[0] + (beat.range[1] - beat.range[0]) * 0.2;
  const midEnd = beat.range[0] + (beat.range[1] - beat.range[0]) * 0.8;

  const opacity = useTransform(
    scrollYProgress,
    [beat.range[0], midStart, midEnd, beat.range[1]],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [beat.range[0], midStart, midEnd, beat.range[1]],
    [40, 0, 0, -40]
  );

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute flex flex-col items-center text-center px-6 max-w-4xl"
    >
      <h2 className="text-5xl md:text-8xl lg:text-9xl mb-4 font-bold text-white/90">
        {beat.title}
      </h2>
      <p className="text-lg md:text-2xl text-white/60 font-light tracking-wide">
        {beat.subtitle}
      </p>
      {beat.title === "POUR PERFECTION" && (
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: "rgba(197, 164, 126, 1)", color: "#000" }}
          className="mt-8 px-8 py-3 border border-gold text-gold rounded-full text-sm tracking-widest uppercase transition-all duration-300 pointer-events-auto"
        >
          Order Now
        </motion.button>
      )}
    </motion.div>
  );
}
