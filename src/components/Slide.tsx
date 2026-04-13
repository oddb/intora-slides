import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { SlideData } from '../types';
import { cn } from '../lib/utils';

interface SlideProps {
  slide: SlideData;
  previewMode?: boolean;
}

function getIcon(name?: string) {
  if (!name) return Icons.Sparkles;
  return (Icons as any)[name] || Icons.Sparkles;
}

/**
 * Lingu brand lockup.
 * Rendered in place of "lingu.no" / "Les mer på lingu.no" footer strings.
 * Asset lives at `public/lingu-logo-white.svg` so Vite copies it verbatim
 * into the build output (works under any `base` path).
 */
function LinguLogo({ className }: { className?: string }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}lingu-logo-white.svg`}
      alt="Lingu"
      className={cn('h-7 md:h-8 w-auto opacity-90', className)}
    />
  );
}

/**
 * Render a slide's footer. Any footer containing "lingu.no" becomes the
 * Lingu logo; everything before " lingu.no" is kept as a text prefix
 * (e.g. "Les mer på ").
 */
function SlideFooter({ text }: { text?: string }) {
  if (!text) return null;

  const linguMatch = /^(.*?)\s*lingu\.no\s*$/i.exec(text);
  if (linguMatch) {
    const prefix = linguMatch[1].trim();
    return (
      <div className="flex items-center justify-center gap-3 text-white/70">
        {prefix && (
          <span className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase">
            {prefix}
          </span>
        )}
        <LinguLogo />
      </div>
    );
  }

  return (
    <p className="text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-white/50">
      {text}
    </p>
  );
}

/* ---------- Shared scaffolding ---------- */

function SlideShell({
  slide,
  children,
  showNotes,
  setShowNotes,
  previewMode,
}: {
  slide: SlideData;
  children: React.ReactNode;
  showNotes: boolean;
  setShowNotes: (v: boolean) => void;
  previewMode?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className={cn(
        'absolute inset-0 flex flex-col items-center justify-center px-8 md:px-16 py-10 md:py-14 text-white overflow-hidden font-sans',
        slide.bgClass,
      )}
    >
      {/* Eyebrow (slide number / section marker) */}
      {slide.eyebrow && (
        <div className="absolute top-10 left-10 md:left-16 z-20 text-[11px] font-black uppercase tracking-[0.4em] text-white/40">
          {slide.eyebrow}
        </div>
      )}

      {/* Brand lockup top-right */}
      <div className="absolute top-10 right-28 md:right-40 z-20 flex items-center gap-2 text-white/60">
        <span className="text-sm font-black tracking-widest uppercase">Intora</span>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl">{children}</div>

      {/* Presenter notes toggle */}
      {!previewMode && (
        <div className="absolute bottom-8 right-8 z-20">
          <button
            onClick={() => setShowNotes(!showNotes)}
            className="p-3 bg-white/15 hover:bg-white/25 backdrop-blur-md rounded-full transition-colors border border-white/25"
            title="Toggle Presenter Notes"
            aria-label="Toggle presenter notes"
          >
            <Icons.MessageSquare size={22} />
          </button>
        </div>
      )}

      <AnimatePresence>
        {showNotes && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="absolute bottom-24 right-8 left-8 md:left-auto md:w-[28rem] p-6 bg-white text-slate-900 rounded-2xl shadow-2xl z-30 border-4 border-slate-900"
          >
            <div className="flex justify-between items-center mb-3">
              <h4 className="font-black uppercase tracking-wider text-sm flex items-center gap-2">
                <Icons.Mic size={16} /> Speaker Script
              </h4>
              <button
                onClick={() => setShowNotes(false)}
                className="hover:text-red-500"
                aria-label="Close presenter notes"
              >
                <Icons.X size={20} />
              </button>
            </div>
            <p className="text-sm leading-relaxed font-medium">
              {slide.speakerScript}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ---------- Layout: TITLE ---------- */

function TitleLayout({ slide }: { slide: SlideData }) {
  const Icon = getIcon(slide.iconName);
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex flex-col items-center text-center gap-6"
    >
      <div className="p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
        <Icon size={40} strokeWidth={1.8} />
      </div>
      <h1 className="font-display text-6xl md:text-8xl font-black tracking-tighter leading-none">
        {slide.title}
      </h1>
      {slide.subtitle && (
        <p className={cn('text-xl md:text-2xl font-semibold max-w-3xl text-balance', slide.accentClass)}>
          {slide.subtitle}
        </p>
      )}
      {slide.body && (
        <p className="text-base md:text-lg text-white/80 max-w-2xl text-balance">
          {slide.body}
        </p>
      )}
      {slide.footer && (
        <div className="mt-4">
          <SlideFooter text={slide.footer} />
        </div>
      )}
    </motion.div>
  );
}

/* ---------- Layout: HOOK ---------- */

function HookLayout({ slide }: { slide: SlideData }) {
  return (
    <div className="flex flex-col items-center text-center gap-10">
      <motion.h2
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="font-display text-3xl md:text-5xl font-black tracking-tight leading-[1.1] max-w-5xl text-balance"
      >
        {slide.title}
      </motion.h2>
      {slide.body && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="text-base md:text-lg text-white/80 max-w-3xl text-balance"
        >
          {slide.body}
        </motion.p>
      )}
      {slide.pillars && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5 w-full max-w-5xl">
          {slide.pillars.map((p, i) => {
            const Icon = getIcon(p.iconName);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.25 + i * 0.07 }}
                className="rounded-2xl bg-white/10 hover:bg-white/15 border border-white/20 backdrop-blur-md p-5 text-left"
              >
                <div className="p-2 rounded-xl bg-white/15 border border-white/20 inline-flex mb-3">
                  <Icon size={22} />
                </div>
                <div className="text-base md:text-lg font-black tracking-tight">
                  {p.title}
                </div>
                {p.subtitle && (
                  <div className="mt-1 text-xs md:text-sm text-white/70 leading-snug">
                    {p.subtitle}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- Layout: GRID (title + feature cards) ---------- */

function GridLayout({ slide }: { slide: SlideData }) {
  const count = slide.features?.length ?? 0;
  const cols =
    count <= 3
      ? 'md:grid-cols-3'
      : count === 4
        ? 'md:grid-cols-2 lg:grid-cols-4'
        : 'md:grid-cols-3 lg:grid-cols-5';

  return (
    <div className="flex flex-col gap-8 md:gap-10">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="max-w-4xl"
      >
        <h2 className="font-display text-3xl md:text-5xl font-black tracking-tight leading-[1.05] text-balance">
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p
            className={cn(
              'mt-3 text-base md:text-lg font-medium max-w-3xl text-balance',
              slide.accentClass,
            )}
          >
            {slide.subtitle}
          </p>
        )}
      </motion.div>

      {slide.features && (
        <div className={cn('grid grid-cols-1 gap-4 md:gap-5', cols)}>
          {slide.features.map((f, i) => {
            const Icon = getIcon(f.iconName);
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.15 + i * 0.06 }}
                className="rounded-2xl bg-white/8 hover:bg-white/12 border border-white/15 backdrop-blur-md p-5 flex flex-col gap-3"
              >
                <div className="p-2 rounded-xl bg-white/15 border border-white/20 inline-flex w-fit">
                  <Icon size={22} />
                </div>
                <div className="text-base md:text-lg font-black tracking-tight leading-snug text-balance">
                  {f.title}
                </div>
                <p className="text-xs md:text-sm text-white/75 leading-snug">
                  {f.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ---------- Layout: COMPARE ---------- */

function CompareColumnBlock({
  heading,
  items,
  tone,
}: {
  heading: string;
  items: string[];
  tone: 'bad' | 'good';
}) {
  const isGood = tone === 'good';
  const Icon = isGood ? Icons.Check : Icons.X;
  return (
    <div
      className={cn(
        'rounded-2xl border backdrop-blur-md p-6 md:p-7 h-full',
        isGood
          ? 'bg-emerald-500/10 border-emerald-300/30'
          : 'bg-red-500/10 border-red-300/25',
      )}
    >
      <div
        className={cn(
          'text-[11px] font-black uppercase tracking-[0.3em] mb-4',
          isGood ? 'text-emerald-200' : 'text-red-200',
        )}
      >
        {heading}
      </div>
      <ul className="space-y-2.5">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: isGood ? 10 : -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: 0.15 + i * 0.04 }}
            className="flex items-start gap-3 text-sm md:text-base font-medium leading-snug"
          >
            <span
              className={cn(
                'mt-0.5 shrink-0 rounded-full p-0.5',
                isGood
                  ? 'bg-emerald-400/20 text-emerald-200'
                  : 'bg-red-400/20 text-red-200',
              )}
            >
              <Icon size={14} strokeWidth={3} />
            </span>
            <span>{item}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function CompareLayout({ slide }: { slide: SlideData }) {
  return (
    <div className="flex flex-col gap-8">
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="font-display text-3xl md:text-5xl font-black tracking-tight leading-[1.05] text-balance max-w-4xl"
      >
        {slide.title}
      </motion.h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
        {slide.compareLeft && (
          <CompareColumnBlock
            heading={slide.compareLeft.heading}
            items={slide.compareLeft.items}
            tone="bad"
          />
        )}
        {slide.compareRight && (
          <CompareColumnBlock
            heading={slide.compareRight.heading}
            items={slide.compareRight.items}
            tone="good"
          />
        )}
      </div>
    </div>
  );
}

/* ---------- Layout: HERO-STATS ---------- */

function HeroStatsLayout({ slide }: { slide: SlideData }) {
  return (
    <div className="flex flex-col items-center text-center gap-8">
      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="font-display text-4xl md:text-6xl font-black tracking-tight leading-none"
      >
        {slide.title}
      </motion.h2>

      {slide.stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 w-full max-w-5xl">
          {slide.stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 + i * 0.08 }}
              className="rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md p-6 md:p-8 text-left"
            >
              <div className="font-display text-5xl md:text-6xl font-black tracking-tighter text-white leading-none">
                {s.value}
              </div>
              <div
                className={cn(
                  'mt-3 text-sm md:text-base font-bold tracking-tight',
                  slide.accentClass,
                )}
              >
                {s.label}
              </div>
              {s.sub && (
                <div className="mt-1 text-xs md:text-sm text-white/70 leading-snug">
                  {s.sub}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {slide.body && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.4 }}
          className="text-sm md:text-base text-white/80 max-w-4xl leading-relaxed"
        >
          {slide.body}
        </motion.p>
      )}

      {slide.footer && <SlideFooter text={slide.footer} />}
    </div>
  );
}

/* ---------- Layout: CTA ---------- */

function CtaLayout({ slide }: { slide: SlideData }) {
  const Icon = getIcon(slide.iconName);
  return (
    <div className="flex flex-col items-center text-center gap-8">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200 }}
        className="p-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md"
      >
        <Icon size={36} />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.1 }}
        className="font-display text-5xl md:text-7xl font-black tracking-tighter leading-none"
      >
        {slide.title}
      </motion.h2>

      {slide.subtitle && (
        <p className={cn('text-lg md:text-xl font-semibold max-w-3xl text-balance', slide.accentClass)}>
          {slide.subtitle}
        </p>
      )}

      {slide.body && (
        <p className="text-base md:text-lg text-white/80 max-w-2xl text-balance">
          {slide.body}
        </p>
      )}

      {slide.contact && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
          className="mt-4 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md px-8 py-6 flex flex-col md:flex-row items-center gap-6 text-left"
        >
          <div className="p-3 rounded-full bg-white/15 border border-white/20">
            <Icons.UserRound size={28} />
          </div>
          <div>
            <div className="text-2xl font-black tracking-tight">
              {slide.contact.name}
            </div>
            <div className={cn('text-sm font-semibold', slide.accentClass)}>
              {slide.contact.role}
            </div>
            <a
              href={`mailto:${slide.contact.email}`}
              className="mt-1 inline-flex items-center gap-2 text-sm md:text-base text-white/90 hover:text-white"
            >
              <Icons.Mail size={16} /> {slide.contact.email}
            </a>
          </div>
        </motion.div>
      )}

      {slide.footer && <SlideFooter text={slide.footer} />}
    </div>
  );
}

/* ---------- Router ---------- */

export default function Slide({ slide, previewMode }: SlideProps) {
  const [showNotes, setShowNotes] = useState(false);

  const body = (() => {
    switch (slide.layout) {
      case 'title':
        return <TitleLayout slide={slide} />;
      case 'hook':
        return <HookLayout slide={slide} />;
      case 'grid':
        return <GridLayout slide={slide} />;
      case 'compare':
        return <CompareLayout slide={slide} />;
      case 'hero-stats':
        return <HeroStatsLayout slide={slide} />;
      case 'cta':
        return <CtaLayout slide={slide} />;
    }
  })();

  return (
    <SlideShell
      slide={slide}
      showNotes={showNotes}
      setShowNotes={setShowNotes}
      previewMode={previewMode}
    >
      {body}
    </SlideShell>
  );
}
