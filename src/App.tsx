import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SLIDES } from './constants';
import Slide from './components/Slide';
import { cn } from './lib/utils';

function slideFromHash(): number {
  const n = parseInt(window.location.hash.replace('#', ''), 10);
  if (Number.isFinite(n) && n >= 1 && n <= SLIDES.length) return n - 1;
  return 0;
}

/**
 * ?preview=1 hides all navigation chrome so the canvas can be captured
 * cleanly (used for producing the OG/Twitter social preview image).
 */
function isPreviewMode(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('preview') === '1';
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(() =>
    typeof window !== 'undefined' ? slideFromHash() : 0,
  );
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const previewMode = isPreviewMode();

  // Sync hash <-> currentSlide for shareable / testable URLs (#1, #2, ...).
  useEffect(() => {
    const target = `#${currentSlide + 1}`;
    if (window.location.hash !== target) {
      history.replaceState(null, '', target);
    }
  }, [currentSlide]);

  useEffect(() => {
    const onHashChange = () => setCurrentSlide(slideFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  const resetPresentation = () => setCurrentSlide(0);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (isAutoPlaying) interval = setInterval(nextSlide, 7000);
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoPlaying, nextSlide]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'r') resetPresentation();
      if (e.key === 'f') toggleFullscreen();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden font-sans selection:bg-white/30">
      <div className="relative w-full h-full">
        <AnimatePresence mode="wait">
          <Slide
            key={currentSlide}
            slide={SLIDES[currentSlide]}
            previewMode={previewMode}
          />
        </AnimatePresence>
      </div>

      {previewMode ? null : <>
      {/* Bottom navigation */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-6 z-40">
        <button
          onClick={prevSlide}
          className="p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20 hover:scale-110 active:scale-95"
          aria-label="Previous Slide"
        >
          <Icons.ChevronLeft size={28} />
        </button>

        <div className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 text-white font-black tracking-widest text-sm">
          <span className="opacity-50">SLIDE</span>
          <span className="text-xl">{currentSlide + 1}</span>
          <span className="opacity-50">/</span>
          <span className="opacity-50">{SLIDES.length}</span>
        </div>

        <button
          onClick={nextSlide}
          className="p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20 hover:scale-110 active:scale-95"
          aria-label="Next Slide"
        >
          <Icons.ChevronRight size={28} />
        </button>
      </div>

      {/* Top bar */}
      <div className="absolute top-8 right-8 flex items-center gap-4 z-40">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className={cn(
            'p-3 backdrop-blur-md rounded-full text-white transition-all border border-white/20 flex items-center gap-2 px-4',
            isAutoPlaying ? 'bg-white/30' : 'bg-white/10 hover:bg-white/20',
          )}
          title="Toggle Auto-play"
        >
          {isAutoPlaying ? <Icons.Pause size={20} /> : <Icons.Play size={20} />}
          <span className="text-[10px] font-black uppercase tracking-widest hidden md:inline">
            {isAutoPlaying ? 'Auto-playing' : 'Auto-play'}
          </span>
        </button>
        <button
          onClick={resetPresentation}
          className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20"
          title="Reset Presentation (R)"
        >
          <Icons.RotateCcw size={20} />
        </button>
        <button
          onClick={toggleFullscreen}
          className="p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all border border-white/20"
          title="Toggle Fullscreen (F)"
        >
          {isFullscreen ? <Icons.Minimize2 size={20} /> : <Icons.Maximize2 size={20} />}
        </button>
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 w-full h-2 bg-white/5 z-50">
        <motion.div
          className="h-full bg-white/40"
          initial={{ width: 0 }}
          animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Keyboard hints */}
      <div className="absolute top-8 left-8 z-40 hidden md:block">
        <div className="flex items-center gap-4 px-4 py-2 bg-white/5 backdrop-blur-sm rounded-lg border border-white/10 text-[10px] uppercase font-bold tracking-widest text-white/40">
          <span className="flex items-center gap-1">
            <kbd className="bg-white/10 px-1 rounded">SPACE</kbd> NEXT
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-white/10 px-1 rounded">←</kbd> PREV
          </span>
          <span className="flex items-center gap-1">
            <kbd className="bg-white/10 px-1 rounded">F</kbd> FULL
          </span>
        </div>
      </div>
      </>}
    </div>
  );
}
